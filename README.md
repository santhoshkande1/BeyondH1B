# BeyondH1B: AI Strategy Engine

BeyondH1B is a premium, AI-powered web application designed to help highly skilled professionals evaluate their eligibility for O-1A (Non-immigrant) and EB-1A (Extraordinary Ability) visas. 

Instead of relying on rigid, manual intake forms, the application allows users to upload unstructured resume data. The backend leverages the **Gemini AI API** to parse the professional experience, mathematically map achievements against rigorous USCIS legal criteria, and generate a personalized "Executive Dossier."

## 🚀 Features

- **Smart Intake:** Upload a raw text resume and let the AI automatically extract your Name, Job Title, and Contact Information.
- **Dynamic Criteria Mapping:** The AI scores your resume against the 8 primary USCIS criteria (e.g., Publications, High Salary, Judging, Original Contributions).
- **Interactive Analytics:** Visualizes your criteria strengths and weaknesses using a dynamic Radar Chart.
- **O-1A vs EB-1A Readiness:** Calculates an estimated readiness score for both visa pathways.
- **Executive Dossier:** Generates a formal, printable letterhead report summarizing the AI's findings, highlighting critical gaps, and suggesting an estimated timeline to file.

## 🏗️ Architecture & Tech Stack

This project was built focusing on a modern, ultra-premium User Experience and strict AI data enforcement.

- **Frontend Framework:** [Next.js (App Router)](https://nextjs.org/) & React
- **Styling:** Custom CSS with Glassmorphism, CSS Grid/Flexbox, and Lucide React icons.
- **Data Visualization:** [Recharts](https://recharts.org/) for the Radar and Progress charts.
- **AI Integration:** `@google/genai` SDK using the `gemini-flash-latest` model.
- **Data Enforcement:** Uses strict JSON Schema (`Type.ARRAY` of `Type.OBJECT`) to mathematically force the LLM to output reliable, structured criteria arrays rather than open-ended string maps.

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- A Google Gemini API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/santhoshkande1/BeyondH1B.git
   cd BeyondH1B
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up your environment variables:**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY="your_api_key_here"
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## ⚠️ Disclaimer

**CONFIDENTIAL & PRIVILEGED:** This application is an AI strategy engine designed for analytical and educational purposes based on general interpretations of USCIS adjudicatory trends. It does **NOT** constitute official legal advice, nor does it guarantee visa approval. Candidates must consult with a licensed, qualified US immigration attorney to verify these findings and formally prepare a petition.
