# sbi_agents_core/middleware.py
import time
from typing import Dict, Any, Tuple
from .config import logger

def validate_dpdp_consent(consent_context: Dict[str, Any]) -> Tuple[bool, str]:
    """
    Validates explicit compliance metrics under the DPDP Act 2023 framework.
    Returns a tuple of (is_valid: bool, status_message: str).
    """
    has_explicit_consent = consent_context.get("has_explicit_consent", False)
    consent_token = consent_context.get("consent_token", "")

    if not has_explicit_consent:
        logger.warning(f"[DPDP Enforcement] Processing blocked. Missing explicit consent context.")
        return False, "DPDP Act 2023 Violation: User has not granted explicit data processing consent authorization."
        
    if not consent_token or len(consent_token) < 8:
        logger.warning(f"[DPDP Enforcement] Defective or blank consent token string rejected.")
        return False, "DPDP Act 2023 Violation: Consent token structural validation failed."

    logger.info(f"[DPDP Compliant] Active data auditing token verified: {consent_token}")
    return True, "Consent verified."


def minimize_personal_data(raw_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Applies strict data minimization by removing clear-text PII (Names, Phone Numbers, Aadhaar)
    from telemetry processing data, leaving purely structural numerical twins.
    """
    sanitized_data = raw_data.copy()
        
    # Define explicit forbidden PII keys
    forbidden_pii_keys = [
        "customer_name", "first_name", "last_name", "phone_number", 
        "mobile", "aadhaar_number", "pan_card", "email_address","account_number", "ifsc_code", "address", "dob"
    ]
    
    pii_stripped = False
    for key in forbidden_pii_keys:
        if key in sanitized_data:
            del sanitized_data[key]
            pii_stripped = True
            
    if pii_stripped:
        logger.info("[DPDP Minimization] Strip-filters successfully dropped raw PII parameters from operational context.")
        
    return sanitized_data


def verify_financial_schema(data: Dict[str, Any]) -> Tuple[bool, str]:
    """
    Verifies structural integrity of quantitative schema parameters prior to feeding 
    downstream deterministic mathematical logic cores.
    """
    required_numerical_fields = [
        "savings_balance", "monthly_outflows", "monthly_emi", 
        "monthly_income", "active_insurance", "ideal_insurance_target"
    ]
    
    for field in required_numerical_fields:
        if field not in data:
            logger.error(f"[Schema Failure] Required mathematical metric missing: {field}")
            return False, f"Structural Validation Fault: Missing required input metric '{field}'."
            
        # Ensure values can safely float compile
        try:
            float(data[field])
        except (ValueError, TypeError):
            logger.error(f"[Schema Failure] Field '{field}' could not be safely cast to structural float.")
            return False, f"DataType Mismatch: Field '{field}' must be a valid numerical representation."
            
    return True, "Schema integrity verified."


def append_regulatory_disclaimers(agent_output: Dict[str, Any]) -> Dict[str, Any]:
    """
    Programmatically stamps precise banking disclaimer headers and legal boundaries
    as mandated by the RBI, SEBI, and IRDAI frameworks onto system outputs.
    """
    modified_output = agent_output.copy()
    
    modified_output["regulatory_envelope"] = {
        "disclaimer_badges": {
            "rbi_advisory_label": "RBI Governance Notice: AI-driven evaluations are auxiliary indicators. Absolute systemic loan commitments remain subject to institutional review metrics.",
            "sebi_warning_label": "SEBI Compliance Warning: Wealth simulations are generated via automated financial tracking rules. Investments remain subject to inherent market risk factors.",
            "irdai_coverage_label": "IRDAI Product Notice: Policy shortfalls are computed via systemic financial twin algorithms. Review absolute policy terms individually."
        },
        "compliance_audit_timestamp": time.time(),
        "human_in_the_loop_required": True if float(modified_output.get("breakdown", {}).get("calculated_dti_percentage", 0.0)) > 50.0 else False
    }
    
    return modified_output


def apply_regulatory_compliance_guardrail(payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    The orchestrator middleware that acts as a structural gatekeeper.
    Processes data alignment, schema constraints, and consent verification profiles.
    """
    # 1. Isolate and validate privacy metrics
    consent_ctx = payload.get("consent_context", {})
    is_consent_valid, consent_msg = validate_dpdp_consent(consent_ctx)
    if not is_consent_valid:
        return {
            "status": "REJECTED_COMPLIANCE_FAILURE",
            "error_log": consent_msg,
            "timestamp": time.time()
        }
        
    # 2. Extract and minimize data parameters
    raw_data = payload.get("data", {})
    minimized_data = minimize_personal_data(raw_data)
    
    # 3. Validate mathematical schema parameters
    is_schema_valid, schema_msg = verify_financial_schema(minimized_data)
    if not is_schema_valid:
        return {
            "status": "REJECTED_INPUT_FAULT",
            "error_log": schema_msg,
            "timestamp": time.time()
        }
        
    # Re-package clean data envelope to transmit downstream safely
    return {
        "status": "READY_FOR_CALCULATION",
        "sanitized_data": minimized_data,
        "consent_token": consent_ctx.get("consent_token")
    }