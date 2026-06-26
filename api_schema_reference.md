# SBI LifeOS - API Schema Reference (Frontend -> Backend)

This document outlines the API endpoints, expected request payloads, and response structures the Next.js frontend will use to communicate with the FastAPI backend. You can use this as a blueprint to build the FastAPI application.

## Base URL
`http://localhost:8000/api/v1`

---

## 1. Authentication Flow

### POST `/auth/send-otp`
- **Description:** Triggers an OTP SMS to the user's phone number.
- **Payload:**
  ```json
  {
    "phone_number": "9999999999"
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "status": "success",
    "message": "OTP sent successfully",
    "transaction_id": "txn_12345"
  }
  ```

### POST `/auth/verify-otp`
- **Description:** Verifies the 6-digit OTP and returns a JWT token.
- **Payload:**
  ```json
  {
    "phone_number": "9999999999",
    "otp": "123456",
    "transaction_id": "txn_12345"
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "status": "success",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user_id": "usr_789"
  }
  ```

---

## 2. Dashboard & Agent Status

### GET `/user/profile`
- **Description:** Fetches the user's KYC details and overall balance.
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):**
  ```json
  {
    "name": "Rahul Sharma",
    "age": 32,
    "occupation": "Sr. Engineer",
    "location": "Mumbai",
    "balance": 1450000,
    "income_month": 245000,
    "spends_month": 112400
  }
  ```

### GET `/agents/status`
- **Description:** Returns the real-time execution status of the 5 sub-agents.
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):**
  ```json
  {
    "agents": [
      { "id": "life", "name": "Life Event Agent", "status": "active", "lastActive": "2 min ago" },
      { "id": "finance", "name": "Finance Agent", "status": "processing", "lastActive": "1 hr ago" },
      { "id": "family", "name": "Family Planning", "status": "idle", "lastActive": "1 day ago" },
      { "id": "security", "name": "Security Agent", "status": "active", "lastActive": "Just now" }
    ]
  }
  ```

---

## 3. AI Insights (Next Best Actions)

### GET `/insights`
- **Description:** Retrieves contextual AI recommendations based on user transaction telemetry.
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):**
  ```json
  {
    "insights": [
      {
        "id": "ins_01",
        "type": "nba",
        "title": "Marriage Milestone Detected",
        "reason": "Sudden high-value jewelry spending velocity detected.",
        "actionLabel": "Open Joint Account",
        "isAccepted": false,
        "isDismissed": false
      }
    ]
  }
  ```

### POST `/insights/{insight_id}/action`
- **Description:** Updates the state of an insight (accept/dismiss).
- **Payload:**
  ```json
  {
    "action": "accept" // or "dismiss"
  }
  ```
- **Response (200 OK):**
  ```json
  { "status": "success" }
  ```

---

## 4. Life Goals

### GET `/goals`
- **Description:** Fetches active financial goals and AI-generated optimization tips.
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):**
  ```json
  {
    "goals": [
      {
        "id": "goal_01",
        "name": "Child Education Fund",
        "targetAmount": 2000000,
        "currentAmount": 450000,
        "deadline": "Dec 2030",
        "aiSuggestion": "Increasing your monthly SIP by ₹5,000 will help you reach this goal 8 months earlier."
      }
    ]
  }
  ```

---

## 5. Transactions

### GET `/transactions`
- **Description:** Fetches historical transactions. Can be paginated and filtered.
- **Query Params:** `?limit=50&category=Food&search=Starbucks`
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):**
  ```json
  {
    "transactions": [
      {
        "id": "txn_001",
        "amount": 450,
        "merchant": "Starbucks",
        "category": "Food",
        "date": "2026-10-24T09:41:00Z",
        "location": "Mumbai"
      }
    ]
  }
  ```

---

## 6. Security & Fraud

### GET `/security/alerts/{alert_id}`
- **Description:** Fetches details of a blocked/flagged transaction.
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):**
  ```json
  {
    "alert_id": "alt_001",
    "amount": 85000,
    "merchant": "Apple Store Online",
    "timestamp": "2026-10-24T14:05:00Z",
    "location": "Moscow, Russia (Anomaly)",
    "device": "Unrecognized Device (Windows 11)"
  }
  ```

### POST `/security/alerts/{alert_id}/resolve`
- **Description:** Resolves a fraud alert (marked safe or blocked).
- **Payload:**
  ```json
  {
    "resolution": "safe" // or "block"
  }
  ```
- **Response (200 OK):**
  ```json
  { "status": "resolved" }
  ```

---

## 7. Profile & DPDP Consents

### GET `/user/consents`
- **Description:** Fetches user's current DPDP data sharing preferences.
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):**
  ```json
  {
    "lifeEventTracking": true,
    "financialAnalysis": true,
    "familyPlanning": false,
    "securityMonitoring": true
  }
  ```

### PUT `/user/consents`
- **Description:** Updates data sharing preferences.
- **Payload:**
  ```json
  {
    "familyPlanning": true
  }
  ```
- **Response (200 OK):**
  ```json
  { "status": "updated" }
  ```
