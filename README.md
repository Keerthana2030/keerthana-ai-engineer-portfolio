# Keerthana Velukati — AI Engineer Portfolio

A responsive Next.js portfolio starter with a dark, futuristic visual style and an optional AI-powered portfolio assistant.

## Included
- Hero section and navigation
- Selected AI/ML projects
- Professional and freelance experience
- Skills and education
- Contact section
- AI portfolio assistant API route (requires an OpenAI API key)
- Resume PDF in `public/`

## Run locally
1. Install Node.js 18.17 or later.
2. Open this folder in a terminal.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Visit http://localhost:3000

## Enable the AI assistant
1. Copy `.env.example` to `.env.local`.
2. Add your API key:
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```
3. Restart the development server.

The API key stays on the server and is not exposed in the browser. The assistant uses a fixed portfolio context and the `gpt-4.1-mini` model. API usage may incur charges.

Without an API key, the portfolio itself works normally; the assistant displays a setup message.

## Deploy
Push the project to GitHub and import the repository into Vercel. Add `OPENAI_API_KEY` under the project's environment variables if you want the assistant enabled.

## Personal details to verify before publishing
- Confirm the freelance automation and social media descriptions accurately reflect the work you want to present.
- Add your actual LinkedIn profile URL in `app/page.tsx` (the current link is a generic LinkedIn homepage).
- Replace `https://example.com` in `app/layout.tsx` with your deployed domain.
- Confirm contact details and resume are current.
- Check that all Biocon-related descriptions are approved for public disclosure. Do not add confidential internal data, documents, screenshots, code, or process details.
- Add GitHub repository/demo links to individual project cards when ready.
