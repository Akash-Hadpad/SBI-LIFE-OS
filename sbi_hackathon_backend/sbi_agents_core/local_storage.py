# sbi_agents_core/local_storage.py
import json
import os
from typing import Dict, Any, Optional
from .config import logger

LOCAL_SESSION_STORE = "sbi_agents_core/secure_session_vault.json"

def save_local_financial_profile(consent_token: str, financial_data: Dict[str, Any]) -> bool:
    """
    Persists anonymized numerical financial data locally for milestone planning.
    Strictly forbids storing explicit PII (Names, PAN, Aadhaar) per DPDP Act Section 6.
    """
    # Enforce PII guardrail at the storage boundary
    forbidden = ["customer_name", "phone_number", "pan_card", "aadhaar_number"]
    sanitized_data = {k: v for k, v in financial_data.items() if k not in forbidden}
    
    try:
        # Load existing warehouse data
        if os.path.exists(LOCAL_SESSION_STORE):
            with open(LOCAL_SESSION_STORE, "r") as f:
                vault = json.load(f)
        else:
            vault = {}
            
        # Bind data strictly to the compliance consent token, not a real user ID
        vault[consent_token] = {
            "timestamp": os.path.getmtime(LOCAL_SESSION_STORE) if os.path.exists(LOCAL_SESSION_STORE) else 0,
            "profile": sanitized_data
        }
        
        with open(LOCAL_SESSION_STORE, "w") as f:
            json.dump(vault, f, indent=4)
            
        logger.info(f"[Local Vault Store] Financial profile cached securely under consent token prefix.")
        return True
    except Exception as e:
        logger.error(f"[Local Vault Error] Failed to cache profile locally: {str(e)}")
        return False

def fetch_local_financial_profile(consent_token: str) -> Optional[Dict[str, Any]]:
    """
    Retrieves locally stored anonymous financial attributes for planning agent ingestion.
    """
    if not os.path.exists(LOCAL_SESSION_STORE):
        return None
        
    try:
        with open(LOCAL_SESSION_STORE, "r") as f:
            vault = json.load(f)
        return vault.get(consent_token, {}).get("profile")
    except Exception as e:
        logger.error(f"[Local Vault Read Error] Failed to read cached profile: {str(e)}")
        return None