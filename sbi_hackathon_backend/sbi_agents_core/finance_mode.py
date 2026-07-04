# sbi_agents_core/finance_mode.py
import math
from typing import Dict, Any, List
from .config import logger

def calculate_financial_health_score(
    savings_balance: float,
    monthly_outflows: float,
    monthly_emi: float,
    monthly_income: float,
    active_insurance: float,
    ideal_insurance_target: float
) -> Dict[str, Any]:
    """
    Computes a deterministic Financial Health Score (0-100) using:
    FHS = 0.40 * Savings Score + 0.35 * DTI Score + 0.25 * Insurance Score
    """
    # 1. Compute Savings Score (Ideal: 6 months of outflow runway)
    runway_months = savings_balance / max(1.0, monthly_outflows)
    savings_score = min(100.0, (runway_months / 6.0) * 100.0)
    
    # 2. Compute Debt-to-Income Score (Ideal: DTI <= 30%, Drops to 0 at >= 50%)
    dti_ratio = monthly_emi / max(1.0, monthly_income)
    dti_score = max(0.0, 100.0 - (dti_ratio * 200.0))
    
    # 3. Compute Insurance Coverage Score (Ideal: Coverage meets or exceeds target)
    insurance_ratio = active_insurance / max(1.0, ideal_insurance_target)
    insurance_score = min(100.0, insurance_ratio * 100.0)
    
    # Calculate Weighted Matrix Equation
    composite_fhs = (0.40 * savings_score) + (0.35 * dti_score) + (0.25 * insurance_score)
    
    return {
        "composite_score": round(composite_fhs, 2),
        "metrics": {
            "savings_score": round(savings_score, 2),
            "dti_score": round(dti_score, 2),
            "insurance_score": round(insurance_score, 2),
            "liquidity_runway_months": round(runway_months, 2),
            "debt_to_income_percentage": round(dti_ratio * 100, 2)
        }
    }


def run_30_day_cash_flow_forecast(
    current_balance: float,
    monthly_income: float,
    fixed_outflows: float,
    historical_variable_txs: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Simulates a 30-day forward liquidity loop factoring in recency-weighted 
    variable daily spending velocities and deterministic fixed recurring milestones.
    """
    # Calculate daily variable velocity based on past transactions
    # Recency weighting: more recent daily expenses carry higher weights
    daily_spend_accumulator = 0.0
    weight_total = 0.0
    
    # Default fallback velocity if no historical transactions are provided
    if not historical_variable_txs:
        daily_velocity = 200.0 
    else:
        for idx, tx in enumerate(historical_variable_txs):
            weight = math.exp(idx / len(historical_variable_txs)) # Recency bias curve
            daily_spend_accumulator += float(tx.get("amount", 0.0)) * weight
            weight_total += weight
        daily_velocity = daily_spend_accumulator / max(0.01, weight_total)

    # Project day-by-day cash flow across a 30-day grid horizon
    forecast_timeline = []
    simulated_balance = current_balance
    
    # Map fixed actions to exact days of the upcoming month cycle
    income_day = 1    # Paycheck drops on Day 1
    fixed_bills_day = 5 # Rent / EMI cuts on Day 5

    for day in range(1, 31):
        # 1. Process deterministic income drops
        if day == income_day:
            simulated_balance += monthly_income
            
        # 2. Process deterministic fixed outlays
        if day == fixed_bills_day:
            simulated_balance -= fixed_outflows
            
        # 3. Apply daily calculated variable velocity degradation
        simulated_balance -= daily_velocity
        
        # Append clear statistical track entries for the frontend Recharts graphs
        forecast_timeline.append({
            "day": day,
            "projected_balance": round(simulated_balance, 2),
            "is_deficit_risk": simulated_balance < 0
        })

    return forecast_timeline


def analyze_financial_health(sanitized_payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    The main operational entry point for the Finance Engine module. 
    Accepts pre-cleansed payload data directly from Step 1's middleware handler.
    """
    data = sanitized_payload.get("sanitized_data", {})
    
    # Pull pure structural numerical parameters
    savings_balance = float(data.get("savings_balance", 0.0))
    monthly_outflows = float(data.get("monthly_outflows", 1.0))
    monthly_emi = float(data.get("monthly_emi", 0.0))
    monthly_income = float(data.get("monthly_income", 1.0))
    active_insurance = float(data.get("active_insurance", 0.0))
    ideal_insurance_target = float(data.get("ideal_insurance_target", 1.0))
    
    historical_txs = data.get("historical_variable_txs", [])

    # 1. Run Financial Health Assessment Equation
    score_analysis = calculate_financial_health_score(
        savings_balance, monthly_outflows, monthly_emi, 
        monthly_income, active_insurance, ideal_insurance_target
    )
    
    # 2. Run 30-Day Liquidity Forecast Simulation Loop
    # Combined fixed outflows = Monthly EMIs + assumed fixed expenses portion
    fixed_outflows = monthly_emi + (monthly_outflows * 0.40)
    timeline_forecast = run_30_day_cash_flow_forecast(
        savings_balance, monthly_income, fixed_outflows, historical_txs
    )

    # 3. Structural Data Packaging
    # Identify localized alert triggers based strictly on data anomalies
    any_deficit_detected = any(day["is_deficit_risk"] for day in timeline_forecast)
    lowest_predicted_balance = min(day["projected_balance"] for day in timeline_forecast)

    logger.info(f"[Finance Core Executed] FHS: {score_analysis['composite_score']}, Deficit Flag: {any_deficit_detected}")

    return {
        "financial_health_score": score_analysis["composite_score"],
        "score_breakdown": score_analysis["metrics"],
        "forecast_timeline": timeline_forecast,
        "structural_insights": {
            "liquidity_deficit_risk_detected": any_deficit_detected,
            "minimum_projected_balance_floor": lowest_predicted_balance,
            "structural_classification_vector": "CRITICAL_RUNWAY" if lowest_predicted_balance < 0 else "STABLE_LIQUIDITY"
        }
    }