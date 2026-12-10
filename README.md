# 💰 AI Money Mentor

<div align="center">

**AI-powered personal finance mentor for every Indian**

*Turning confused savers into confident investors — in 5 minutes, for free.*

![ET Gen AI Hackathon 2026](https://img.shields.io/badge/ET%20Gen%20AI%20Hackathon-2026-green?style=for-the-badge)
![Team PromptPioneers](https://img.shields.io/badge/Team-PromptPioneers-blue?style=for-the-badge)
![Made in India](https://img.shields.io/badge/Made%20in-India%20🇮🇳-orange?style=for-the-badge)

</div>

---

## 🎯 The Problem

> **95% of Indians have no financial plan.**
> Financial advisors charge ₹25,000+ per year and serve only High Net-worth Individuals.

Most Indians are confused about where to invest, how much insurance to buy, how to save tax, and when they can retire. Expert financial advice is a luxury only the rich can afford.

**We built AI Money Mentor to change that.**

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 💯 **Money Health Score** | 5-minute form → AI scores your finances across 6 dimensions |
| 🎯 **FIRE Path Planner** | Calculate your retirement corpus, SIP needs, and milestones |
| 🌟 **Life Event Advisor** | Get a financial plan for bonus, marriage, baby, health emergency, home buying |
| 🤖 **AI Chatbot** | 24/7 personal finance assistant with Indian context |
| 🔊 **Summary + Voice** | Point-by-point summary with text-to-speech readout |
| 📱 **WhatsApp Share** | Share your Money Health Score with friends |
| 🌙 **Dark / Light Mode** | Full theme support |

---

## 🏗️ Architecture

```
Frontend          Backend           AI Layer
─────────         ───────           ────────
React 18          Python 3.11       Llama 3.3 70B
Vite              FastAPI           via Groq API
CSS Modules       Pydantic          (Free tier)
Plus Jakarta Sans Uvicorn
Syne Font
```

---

## 🚀 Setup & Run

### Prerequisites
- Python 3.11+
- Node.js 18+
- Free Groq API key from [console.groq.com](https://console.groq.com)

### 1. Backend

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your GROQ_API_KEY to .env
python -m uvicorn main:app --reload
# ✅ Runs on http://localhost:8000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Add your VITE_GROQ_API_KEY to frontend/.env
npm run dev
# ✅ Runs on http://localhost:5173
```

### 3. Get Free Groq API Key
1. Go to [console.groq.com](https://console.groq.com)
2. Sign up → API Keys → Create Key
3. Copy and paste in both `.env` files

---

## 📁 Project Structure

```
ai-money-mentor/
│
├── 📂 backend/
│   ├── main.py                  ← FastAPI app entry point
│   ├── requirements.txt         ← Python dependencies
│   ├── .env.example             ← Environment variables template
│   ├── 📂 routers/
│   │   └── health_score.py      ← POST /api/health-score endpoint
│   └── 📂 services/
│       └── claude_service.py    ← Groq AI integration
│
└── 📂 frontend/
    ├── index.html
    ├── vite.config.js
    ├── .env.example             ← Environment variables template
    └── 📂 src/
        ├── App.jsx              ← Main app with routing + theme
        ├── index.css            ← Global styles + CSS variables
        ├── 📂 pages/
        │   ├── LandingPage.jsx        ← Hero + How it works + counters
        │   ├── OnboardingForm.jsx     ← 5-step Money Health Score form
        │   ├── ScoreDashboard.jsx     ← Results + WhatsApp share
        │   ├── LifeEventAdvisor.jsx   ← Life event financial plans
        │   └── FIREPlanner.jsx        ← FIRE retirement calculator
        ├── 📂 components/
        │   ├── Navbar.jsx             ← Top navbar with theme toggle
        │   ├── ChatBot.jsx            ← AI chatbot (bottom right corner)
        │   └── SummaryPopup.jsx       ← Summary with voice readout
        └── 📂 api/
            └── index.js               ← Axios API calls to backend
```

---

## 💡 How It Works

```
User fills      AI analyses      User gets
5-min form  →   financial data → personalised
                via Llama 3.3    score + plan
                70B model        in seconds
```

1. **User inputs** age, income, expenses, investments, insurance, debt, tax details
2. **FastAPI backend** validates and builds a structured prompt
3. **Groq AI** (Llama 3.3 70B) analyses data as an Indian finance expert
4. **Response parsed** into scores, tips, and action items
5. **Dashboard rendered** with animated score ring, dimension cards, and recommendations

---

## 🌟 Why AI Money Mentor Wins

| Traditional Advisors | AI Money Mentor |
|---------------------|-----------------|
| ₹25,000+/year | **Free forever** |
| Only for HNIs | **For every Indian** |
| Appointment needed | **Instant, 24/7** |
| Generic advice | **Personalised to you** |
| Single meeting | **Always available** |

---

## 👥 Team PromptPioneers

Built with ❤️ for **ET Gen AI Hackathon 2026**

*Making financial planning as accessible as checking WhatsApp.*


---

## 🔮 Future Roadmap

### Phase 1 — Enhanced Core (Q2 2026)

```
┌─────────────────────────────────────────────────────────┐
│                     PHASE 1 GOALS                       │
│                                                         │
│  📊 Tax Wizard        Upload Form 16 → AI finds every   │
│                       deduction you're missing          │
│                                                         │
│  👫 Couple's Planner  Joint financial planning for      │
│                       both partners combined            │
│                                                         │
│  📈 MF Portfolio      Upload CAMS statement → get       │
│     X-Ray             XIRR, overlap analysis, rebalance │
└─────────────────────────────────────────────────────────┘
```

### Phase 2 — Personalisation (Q3 2026)

```
┌─────────────────────────────────────────────────────────┐
│                     PHASE 2 GOALS                       │
│                                                         │
│  🔐 User Accounts     Save score history, track         │
│                       improvement over time             │
│                                                         │
│  📱 Mobile App        Native Android + iOS app          │
│                       with push notifications           │
│                                                         │
│  🔔 Smart Alerts      "Your emergency fund dropped      │
│                       below 3 months — act now"         │
│                                                         │
│  🌍 Regional          Tamil, Hindi, Telugu support      │
│     Languages                                           │
└─────────────────────────────────────────────────────────┘
```

### Phase 3 — ET Integration (Q4 2026)

```
┌─────────────────────────────────────────────────────────┐
│                     PHASE 3 GOALS                       │
│                                                         │
│  📰 ET News Feed      Personalised financial news       │
│     Integration       based on your portfolio           │
│                                                         │
│  🤝 Expert Connect    Connect with SEBI-registered      │
│                       advisors for complex cases        │
│                                                         │
│  🏦 Bank Integration  Read-only bank account sync       │
│                       for automatic score updates       │
│                                                         │
│  📊 Market Insights   Real-time SIP recommendations     │
│                       based on market conditions        │
└─────────────────────────────────────────────────────────┘
```

### Phase 4 — Scale (2027)

```
┌─────────────────────────────────────────────────────────┐
│                     PHASE 4 GOALS                       │
│                                                         │
│  🎯 Target            10 million Indian users           │
│                                                         │
│  🏪 Marketplace       Curated, unbiased mutual fund     │
│                       and insurance recommendations     │
│                                                         │
│  🤖 AI Agent          Fully autonomous financial        │
│                       agent that executes SIPs,         │
│                       rebalances portfolio              │
│                                                         │
│  🌐 Expansion         Southeast Asia — same problem,    │
│                       same solution                     │
└─────────────────────────────────────────────────────────┘
```

---

## 📊 Impact Vision

| Metric | Current | 6 Months | 1 Year |
|--------|---------|----------|--------|
| Users | MVP | 10,000 | 1,00,000 |
| Features | 3 core | 6 features | Full platform |
| Languages | English | + Hindi, Tamil | + 8 languages |
| Avg Score Improvement | - | 15% | 25% |
| Indians with a financial plan | 5% | Growing | 20%+ |

---

## 🧠 Technical Vision

- **Agentic AI** — Move from Q&A to autonomous financial agent that monitors, alerts, and acts
- **Fine-tuned Model** — Train a custom LLM on Indian financial data, SEBI regulations, and tax laws
- **Real-time Data** — Live NSE/BSE integration for portfolio valuation
- **Federated Learning** — Learn from user patterns while keeping data private
- **Voice First** — Complete voice-driven financial planning in Hindi and Tamil
