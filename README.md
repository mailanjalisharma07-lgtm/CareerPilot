CareerPilot
AI-assisted career guidance MVP for students and early-career applicants.
Version 1 scope
CareerPilot's first version focuses on three core capabilities:
Resume upload — upload a resume and extract its text for analysis.
Job-description matching — compare resume content with a target job description and show matched requirements, gaps, and an indicative compatibility summary.
Learning roadmap — generate a prioritised learning plan based on identified skill gaps.
Planned for a future version
AI mock interviews and answer feedback.
Advanced dashboard, progress analytics, and saved comparisons.
Job-board and learning-platform integrations.
Proposed technology stack
Frontend: Next.js, React
Styling: Tailwind CSS
Backend: Next.js server-side routes / Node.js
Database: MongoDB
AI: OpenAI API
Version control: Git and GitHub
Deployment: Vercel
Getting started
The implementation is currently in the planning/setup stage. Once the application scaffold is added:
Install Node.js LTS.
Install dependencies with npm install.
Create a local .env.local file for server-side configuration.
Add your OpenAI API key as OPENAI_API_KEY in .env.local.
Start the development server with npm run dev.
Security: Never commit .env.local, API keys, or private resume files to GitHub. Keep API calls that use the secret key on the server.
Responsible use
The resume/job-description match is an indicative compatibility assessment, not an official score from a proprietary ATS and not a guarantee of employment. AI-generated suggestions may be incomplete and should be reviewed by the user.
Student project details
Student: Anjali Sharma
Intern ID: TBI-26200179
Institution: Graphic Era Deemed to be University
Programme: B.Tech, 2nd Year
Status
Project proposal revised to a focused MVP. Implementation and public repository setup are pending.
