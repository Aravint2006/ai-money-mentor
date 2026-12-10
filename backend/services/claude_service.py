from groq import Groq
import json
import os
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def calculate_money_health_score(user_data: dict) -> dict:
    prompt = f"""
You are an expert Indian personal finance advisor. Based on the following user data, calculate a Money Health Score.

User Data:
- Age: {user_data['age']}
- Monthly Income: ₹{user_data['monthly_income']}
- Monthly Expenses: ₹{user_data['monthly_expenses']}
- Emergency Fund (months of expenses saved): {user_data['emergency_fund_months']}
- Has Health Insurance: {user_data['has_health_insurance']}
- Has Life Insurance: {user_data['has_life_insurance']}
- Monthly Investment Amount: ₹{user_data['monthly_investment']}
- Investment Types: {', '.join(user_data['investment_types']) if user_data['investment_types'] else 'None'}
- Total Debt EMI per month: ₹{user_data['monthly_emi']}
- Uses 80C tax deductions: {user_data['uses_80c']}
- Has NPS/PPF: {user_data['has_nps_ppf']}

Score each of the 6 dimensions out of 100 and give ONE specific, actionable tip for each.
Indian context is important — mention SIP, ELSS, NPS, PPF, term insurance, etc. where relevant.

Respond ONLY with a valid JSON object, no markdown, no explanation:
{{
  "overall_score": <number 0-100>,
  "grade": "<A+/A/B+/B/C+/C/D>",
  "summary": "<2 sentence overall assessment>",
  "dimensions": {{
    "emergency_fund": {{
      "score": <0-100>,
      "label": "Emergency preparedness",
      "tip": "<specific actionable tip>"
    }},
    "insurance": {{
      "score": <0-100>,
      "label": "Insurance coverage",
      "tip": "<specific actionable tip>"
    }},
    "investments": {{
      "score": <0-100>,
      "label": "Investment diversification",
      "tip": "<specific actionable tip>"
    }},
    "debt": {{
      "score": <0-100>,
      "label": "Debt health",
      "tip": "<specific actionable tip>"
    }},
    "tax": {{
      "score": <0-100>,
      "label": "Tax efficiency",
      "tip": "<specific actionable tip>"
    }},
    "retirement": {{
      "score": <0-100>,
      "label": "Retirement readiness",
      "tip": "<specific actionable tip>"
    }}
  }},
  "top_actions": [
    "<most urgent action 1>",
    "<most urgent action 2>",
    "<most urgent action 3>"
  ]
}}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7,
        max_tokens=1500,
    )

    raw = response.choices[0].message.content.strip()
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    return json.loads(raw.strip())