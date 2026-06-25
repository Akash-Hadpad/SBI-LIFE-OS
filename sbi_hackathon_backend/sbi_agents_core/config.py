import os
import logging
from google import genai

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("sbi_agent_core")

try:

    client = genai.Client()
    logger.info("Successfully established Google GenAI API Client connection context.")
except Exception as e:
    logger.critical(f"Failed to bind GenAI client infrastructure layout. Environment token missing or dropped: {str(e)}")
    raise RuntimeError("Ecosystem pipeline initialization break. Halt sequence.") from e