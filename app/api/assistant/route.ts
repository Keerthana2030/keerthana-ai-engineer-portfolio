
import { NextResponse } from "next/server";

const portfolioContext = `
You are the portfolio assistant for Keerthana Velukati. Answer questions using only this context.

If a question asks for information not present here, say you don't have that detail and suggest contacting Keerthana at keerthanavelukati@gmail.com.

Keep answers concise, warm, professional, and in first person only when natural. Do not invent metrics, dates, clients, or responsibilities.

PROFILE
Keerthana is an AI engineer with a B.Tech in Computer Science & Engineering (AI & ML) from Sreenidhi Institute of Science and Technology (2022–2026). Based in Hyderabad, India.

EXPERIENCE

Biocon Biologics — AI Intern (June 2026–Present):
Built enterprise AI chatbots using Python, Anthropic Claude, and RAG, integrating contextual knowledge retrieval into internal business applications. Developed AI-powered workflow solutions using Microsoft Copilot Studio and Power Automate. Collaborated with stakeholders to translate business requirements into AI workflows, test and deploy internal solutions, and improve usability and reliability.

Wexa AI — AI Engineer Intern (Oct 2025–Feb 2026):
Contributed to an AI SDR coworker that automated prospect research, personalized outreach, and multi-step sales workflows using Python and LLM-based automation. Developed Python workflows and backend logic for content and email generation. Worked on RAG systems, LLM/SLM integration, prompt engineering, semantic search, and retrieval optimization.

Freelance Automation Engineer:
Worked on workflow automation and process improvements using automation platforms and AI-enabled tools. Do not claim specific clients, dates, or quantified outcomes.

Freelance Social Media Manager:
Around four years of freelance experience supporting clients with content planning, LinkedIn management, audience engagement, lead generation support, and administrative/social media operations. Do not invent client names or results.

PROJECTS

AI Research Agent:
Python, LangGraph, RAG, FAISS, FastAPI, Hugging Face. Full-stack AI research application using LangGraph and RAG to retrieve relevant information and generate context-aware responses. Includes FAISS semantic search, FastAPI REST APIs, LLM provider fallback handling, and structured agent workflows.

COE Digital Enablement Prototype:
Streamlit, RAG, FAISS, OpenAI. Enterprise knowledge assistant and interactive dashboard for retrieving information from internal documentation, with embedding-based semantic retrieval and confidence-based response handling.

Smart Crop Disease Detection:
Python, TensorFlow, CNN, OpenCV. CNN image classification system for crop disease detection, achieving 97% accuracy, with image preprocessing and augmentation.

SKILLS

Python, Java, JavaScript, TypeScript, SQL, React.js, FastAPI, Django, REST APIs, LLMs, Generative AI, AI Agents, RAG, Prompt Engineering, Semantic Search, n8n, UiPath, LangChain, LangGraph, Hugging Face, OpenAI, Anthropic Claude, TensorFlow, PyTorch, Scikit-learn, Pandas, PostgreSQL, MySQL, FAISS, AWS, Docker, Git, Microsoft Power Automate, Microsoft Copilot Studio, Power BI.
`;

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error: "OpenAI API key is missing. Please configure OPENAI_API_KEY in .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const question = body.question;

    if (typeof question !== "string" || !question.trim()) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          temperature: 0.3,
          messages: [
            {
              role: "system",
              content: portfolioContext,
            },
            {
              role: "user",
              content: question.trim(),
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error(
        "OpenAI API Error:",
        response.status,
        data.error?.message || data
      );

      return NextResponse.json(
        {
          error:
            data.error?.message ||
            "OpenAI API request failed. Please try again later.",
        },
        { status: 502 }
      );
    }

    const answer = data.choices?.[0]?.message?.content;

    if (!answer) {
      return NextResponse.json(
        { error: "The AI assistant returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ answer });

  } catch (error) {
    console.error("Assistant Route Error:", error);

    return NextResponse.json(
      {
        error: "Something went wrong while connecting to the AI assistant.",
      },
      { status: 500 }
    );
  }
}
