# Keerthana Velukati | AI Engineer Portfolio

<p align="center">
  <a href="https://keerthana-ai-engineer-portfolio.vercel.app/">
    <strong>🌐 View Live Portfolio</strong>
  </a>
</p>

A personal portfolio showcasing my work in Artificial Intelligence, Generative AI, AI Agents, RAG systems, and workflow automation.

Built with Next.js, TypeScript, and modern web technologies, the portfolio brings together my projects, professional experience, technical skills, and background in building practical AI solutions.

## ✨ Features

- **Personal Portfolio:** Introduction, experience, education, and technical skills.
- **AI/ML Projects:** Showcases selected projects with descriptions, technologies, and GitHub links.
- **Workflow Automation:** Highlights automation solutions built using n8n, UiPath, and Microsoft Power Platform.
- **Interactive AI Assistant:** Optional OpenAI-powered assistant that answers questions using portfolio information. Requires an API key and available API credits.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Resume Access:** Downloadable resume.
- **Contact Links:** Direct access to professional profiles and contact information.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React.js, TypeScript |
| Styling | CSS |
| Backend | Next.js API Routes |
| AI & LLMs | OpenAI, Anthropic Claude, RAG |
| AI Development | LangChain, LangGraph, Hugging Face |
| Automation | n8n, UiPath, Power Automate |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## 🚀 Featured Projects

### 1. AI Research Agent
**Tech:** Python, LangGraph, RAG, FAISS, FastAPI, Hugging Face

A full-stack AI research application that retrieves relevant information and generates context-aware responses.

- Semantic search using FAISS.
- Structured agent workflows using LangGraph.
- FastAPI REST endpoints.
- LLM provider fallback handling.

[View Source Code](https://github.com/Keerthana2030/ai-research-agent)

### 2. COE Digital Enablement Prototype
**Tech:** Python, Streamlit, RAG, FAISS, OpenAI

An enterprise knowledge assistant and interactive dashboard designed to retrieve information from internal documentation.

- Embedding-based semantic retrieval.
- Context-aware question answering.
- Confidence-based response handling.
- Interactive dashboard for exploring information.

[Explore GitHub](https://github.com/Keerthana2030/coe-digital-enablement-prototype)

### 3. Smart Crop Disease Detection
**Tech:** Python, TensorFlow, CNN, OpenCV

An image classification project for detecting crop diseases using convolutional neural networks.

- Image preprocessing and augmentation.
- CNN-based image classification.
- Achieved 97% model accuracy.

[Explore GitHub](https://github.com/Keerthana2030)

## 💼 Experience

**AI Intern — Biocon Biologics**
- Developing enterprise AI chatbot and knowledge retrieval solutions.
- Working with Python, Claude, RAG, Copilot Studio, and Power Automate.
- Building AI-enabled workflows for business process improvement.

**AI Engineer Intern — Wexa AI**
- Contributed to an AI SDR coworker for prospect research and personalized outreach.
- Developed Python and LLM-based automation workflows.
- Worked on RAG, semantic search, prompt engineering, and retrieval optimization.

**Freelance Automation Engineer**
- Exploring and developing workflow automation solutions using n8n, UiPath, and AI-enabled tools.

**Freelance Social Media Manager**
- Around four years of experience in content planning, LinkedIn management, audience engagement, and social media operations.

## ⚙️ Run Locally

### Prerequisites
- Node.js 18.17 or later
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Keerthana2030/keerthana-ai-engineer-portfolio.git
```

Navigate into the project:

```bash
cd keerthana-ai-engineer-portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Optional: Configure the AI Assistant

The portfolio can run without an OpenAI API key. To enable the live AI assistant:

1. Create an API key from [OpenAI API Keys](https://platform.openai.com/api-keys).
2. Create a `.env.local` file in the project root.
3. Add:

```env
OPENAI_API_KEY=your_api_key_here
```

4. Restart the development server.

The assistant uses the `gpt-4.1-mini` model through a server-side API route. API usage is billed separately from ChatGPT subscriptions.

**Security:** Never commit `.env.local` or expose your API key in frontend code.

## 🌐 Deployment

The portfolio is deployed using Vercel.

**Live Website:** https://keerthana-ai-engineer-portfolio.vercel.app/

To deploy your own version:
1. Fork or clone this repository.
2. Import it into [Vercel](https://vercel.com/).
3. Configure environment variables if enabling the AI assistant.
4. Deploy.

## 📬 Connect With Me

- **Portfolio:** https://keerthana-ai-engineer-portfolio.vercel.app/
- **GitHub:** https://github.com/Keerthana2030
- **LinkedIn:** https://www.linkedin.com/in/keerthana-velukati-367710250/
- **Email:** keerthanavelukati@gmail.com

---

<p align="center">
  Designed and built by Keerthana Velukati
</p>
