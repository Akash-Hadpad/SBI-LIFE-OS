# sbi_agents_core/planning_mode.py
import math
from typing import Dict, Any, Tuple
from .config import logger
from .local_storage import fetch_local_financial_profile 

# --- MODULE BENCHMARKS ---
SBI_INTEREST_RATE_ANNUAL = 8.40      # System-standard baseline for regular salaried home loans
REAL_ESTATE_INFLATION_ANNUAL = 6.0   # Average domestic real estate compounding inflation index
FOIR_LIMIT_MULTIPLIER = 0.45         # Max 45% Fixed Obligation to Income Ratio for loan sizing


def extract_and_merge_profile(payload: Dict[str, Any]) -> Tuple[Dict[str, Any], str]:
    """
    Extracts the user payload parameters and merges context from the local storage
    vault if a valid DPDP compliance token is present.
    """
    consent_token = payload.get("consent_token", "")
    request_data = payload.get("data", {})
    
    cached_profile = fetch_local_financial_profile(consent_token) if consent_token else None
    
    if cached_profile:
        logger.info("[Planning Core] Local cache hit. Merging static profile markers.")
        return {**cached_profile, **request_data}, "LOCAL_VAULT_MERGED"
    
    logger.info("[Planning Core] Local cache miss. Parsing incoming inline stream data.")
    return request_data, "DIRECT_REQUEST"


def calculate_monthly_emi(principal: float, annual_rate: float, tenure_years: int) -> float:
    """
    Calculates standard reducing-balance monthly equated installments (EMI).
    """
    r_monthly = (annual_rate / 12) / 100
    n_months = tenure_years * 12
    
    if r_monthly > 0:
        return (principal * r_monthly * math.pow(1 + r_monthly, n_months)) / (math.pow(1 + r_monthly, n_months) - 1)
    return principal / n_months


def simulate_buy_now_scenario(property_value: float, tenure_years: int) -> Dict[str, Any]:
    """
    Calculates immediate loan requirements, margin targets, and debt service metrics.
    """
    downpayment = property_value * 0.20  # Baseline 20% downpayment margin
    loan_amount = property_value * 0.80
    
    emi = calculate_monthly_emi(loan_amount, SBI_INTEREST_RATE_ANNUAL, tenure_years)
    total_repayment = emi * (tenure_years * 12)
    
    return {
        "current_cost": property_value,
        "required_downpayment": round(downpayment, 2),
        "loan_amount": round(loan_amount, 2),
        "estimated_monthly_emi": round(emi, 2),
        "total_interest_payable": round(total_repayment - loan_amount, 2)
    }


def simulate_wait_and_save_scenario(property_value: float, tenure_years: int, wait_years: int) -> Dict[str, Any]:
    """
    Calculates future real estate inflation adjustments and delay cost penalties.
    """
    future_cost = property_value * math.pow(1 + (REAL_ESTATE_INFLATION_ANNUAL / 100), wait_years)
    downpayment_future = future_cost * 0.20
    loan_amount_future = future_cost * 0.80
    
    emi_future = calculate_monthly_emi(loan_amount_future, SBI_INTEREST_RATE_ANNUAL, tenure_years)
    total_repayment_future = emi_future * (tenure_years * 12)
    
    return {
        "future_cost_inflated": round(future_cost, 2),
        "required_downpayment_future": round(downpayment_future, 2),
        "loan_amount_future": round(loan_amount_future, 2),
        "future_monthly_emi": round(emi_future, 2),
        "total_interest_payable_future": round(total_repayment_future - loan_amount_future, 2),
        "cost_of_delay": round(future_cost - property_value, 2)
    }


def assess_financial_feasibility(merged_data: Dict[str, Any], buy_now_emi: float, downpayment_needed: float) -> Dict[str, Any]:
    """
    Runs core budget rules to determine risk recommendations.
    """
    savings_balance = float(merged_data.get("savings_balance", 0.0))
    monthly_income = float(merged_data.get("monthly_income", 1.0))
    monthly_outflows = float(merged_data.get("monthly_outflows", 0.0))
    existing_emi = float(merged_data.get("monthly_emi", 0.0))
    
    disposable_income = monthly_income - monthly_outflows - existing_emi
    is_emi_affordable = buy_now_emi <= (monthly_income * FOIR_LIMIT_MULTIPLIER)
    has_downpayment = savings_balance >= downpayment_needed
    
    if has_downpayment and is_emi_affordable:
        recommendation = "STRATEGY_BUY_NOW"
        reasoning = f"Available liquid capital meets the required 20% downpayment margin of ₹{downpayment_needed:,.2f}. Monthly EMI splits comfortably within your 45% FOIR limit."
    elif not has_downpayment and is_emi_affordable:
        recommendation = "STRATEGY_SIP_AND_WAIT"
        reasoning = f"Monthly disposable cashflow supports debt servicing parameters, but current liquid reserves have a deficit of ₹{downpayment_needed - savings_balance:,.2f} for immediate registration downpayments."
    else:
        recommendation = "STRATEGY_DEFER_AND_BOOST"
        reasoning = "Target loan servicing bounds exceed optimal household risk parameters or present debt obligations constrain necessary surplus streams."

    return {
        "net_monthly_disposable_surplus": round(disposable_income, 2),
        "is_emi_affordable_now": is_emi_affordable,
        "has_downpayment_now": has_downpayment,
        "actionable_recommendation": recommendation,
        "compliance_reasoning": reasoning
    }


def run_planning_simulation(payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    Main Orchestration Function. Coordinates profile retrieval, execution of simulation matrix, 
    and policy evaluation steps.
    """
    # 1. Pipeline Input Resolution
    merged_data, source_tag = extract_and_merge_profile(payload)
    
    # Extract structural constraints
    target_property_value = float(merged_data.get("target_property_value", 5000000.0))
    loan_tenure_years = int(merged_data.get("loan_tenure_years", 20))
    wait_years = int(merged_data.get("wait_years", 2))
    
    # 2. Run Modular Simulations
    buy_now_results = simulate_buy_now_scenario(target_property_value, loan_tenure_years)
    wait_save_results = simulate_wait_and_save_scenario(target_property_value, loan_tenure_years, wait_years)
    
    # 3. Process Feasibility Checks
    feasibility = assess_financial_feasibility(
        merged_data=merged_data, 
        buy_now_emi=buy_now_results["estimated_monthly_emi"], 
        downpayment_needed=buy_now_results["required_downpayment"]
    )
    
    # 4. Construct Final Payload Output
    return {
        "status": "SUCCESS",
        "data_source": source_tag,
        "buy_now_metrics": buy_now_results,
        "wait_and_save_metrics": wait_save_results,
        "feasibility_assessment": feasibility
    }