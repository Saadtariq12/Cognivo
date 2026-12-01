# Cognivo — Backend

Cognivo is an AI-powered interview system that conducts dynamic interviews based on candidate information and job requirements.

It uses specialized AI agents to generate questions, evaluate candidate answers, extract candidate information, and prepare final interview assessments for recruiters.

## Tech Stack

**Backend**
- Node.js
- Express.js
- JavaScript

**Database**
- Supabase
- PostgreSQL

**AI**
- Ollama
- Qwen3 4B (local open-source model; replacing Gemini)

**Other Tools**
- React, Vite, TypeScript (frontend)
- Brevo (invitation emails)
- Postman
- Redis (planned)

## How Cognivo Works

1. A recruiter creates an interview and invites a candidate through email.
2. The candidate opens the invitation link and verifies their email.
3. Cognivo starts the interview with an introductory question.
4. AI agents generate questions based on the candidate's background, job requirements, and previous answers.
5. The Evaluator Agent evaluates each answer and provides signals to guide the next question.
6. When the interview is complete, the Final Assessment Agent generates an assessment.
7. The recruiter can review the candidate's interview results and assessment.

AI assessments are intended to support recruiters, not make hiring decisions automatically.

## AI Agents

Cognivo uses specialized agents, each responsible for a particular task.

### 1. Question Agent

Generates the next interview question using:
- Candidate introduction, projects, and skills
- Job requirements
- Current interview stage and topic
- Previous questions and answers
- Previous evaluation signals

It returns a question along with its intent, topic, and difficulty.

### 2. Evaluator Agent

Evaluates the candidate's answer and returns information such as:
- Correctness
- Concepts covered and missing
- Demonstrated skills
- Whether a follow-up is needed
- Whether to move to another topic
- Whether difficulty should increase
- Interview stage progression
- Whether the interview should finish

### 3. Context Extractor Agent

Processes the candidate's introductory answer and extracts:
- Introduction
- Projects
- Skills

This information is stored and used during the interview.

### 4. Final Assessment Agent

Generates an overall assessment using the candidate's information, job requirements, interview answers, and evaluations.

The assessment includes:
- Technical score
- Communication score
- Problem-solving score
- Eligibility score
- Strengths
- Weaknesses
- Recommendation

The assessment helps recruiters review job-relevant evidence.

## Interview Engine

The Interview Engine manages the interview workflow and coordinates the agents.

```text
Candidate Answer
       |
       v
   Store Answer
       |
       v
  Evaluator Agent
       |
       v
 Store Evaluation
       |
       v
  Interview Engine
       |
       |----------------------|
       |                      |
       v                      v
Continue Interview       Finish Interview
       |                      |
       v                      v
 Question Agent        Final Assessment Agent
       |                      |
       v                      v
 Store Next Question   Store Final Assessment
```

The backend controls the workflow rather than allowing individual agents to manage the entire interview.

## Backend Structure

The main backend structure is organized as follows:

```text
backend/
└── src/
    ├── config/
    │   └── database.js
    │
    ├── controllers/
    ├── models/
    ├── routers/
    │
    ├── services/
    │   ├── InterviewAgents/
    │   ├── AgentsPrompts/
    │   ├── Assessment/
    │   ├── Interview/
    │   └── ollamaService.js
    │
    ├── middleware/
    ├── utils/
    ├── app.js
    └── index.js
```

**What these folders do:**

- `config/` — Database and application configuration.
- `controllers/` — Handles incoming API requests.
- `models/` — Contains database operations.
- `routers/` — Defines API routes.
- `services/` — Contains AI agents and interview business logic.
- `middleware/` — Handles authentication and request processing.
- `utils/` — Contains reusable helper functions.

The exact files may change as the project develops.

## Database

Cognivo uses Supabase with PostgreSQL.

The database stores:
- Recruiter profiles
- Candidate information
- Interviews and job requirements
- Interview invitations
- Interview sessions
- Questions and answers
- Individual answer evaluations
- Final assessments

## Main Interview APIs

### Start Interview

```http
POST /api/interview/start
```

Starts an interview and returns the first question.

### Submit Answer

```http
POST /api/interview/answer
```

Submits the candidate's answer. The backend stores and evaluates it, then either returns the next question or completes the interview and generates the final assessment.

## AI Model Integration

Cognivo initially used the Google Gemini API.

The project is transitioning to **Qwen3 4B through Ollama**, allowing the model to run locally without paying for an external API.

Ollama provides the connection between the Node.js backend and the locally running model.

```text
AI Agent
   |
   v
ollamaService.js
   |
   v
Ollama
   |
   v
Qwen3 4B
```

The shared Ollama service allows multiple agents to use the same model connection.

## Running Locally

### 1. Clone the repository

```bash
git clone <repository-url>
cd <repository-folder>/backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend folder.

Add the required Supabase and email-service credentials using the variable names configured in the project.

### 4. Install and run Ollama

Download Ollama from:

https://ollama.com/download

Pull the model if it is not already installed:

```bash
ollama pull qwen3:4b-instruct
```

Make sure the Ollama service is running before starting the backend.

### 5. Start the backend

Depending on the scripts in `package.json`:

```bash
npm run dev
```

or:

```bash
npm start
```

## Current Development Status

### Implemented

- Node.js and Express backend
- Supabase/PostgreSQL integration
- Recruiter authentication
- Candidate invitation and email verification
- Interview creation and invitation workflow
- Candidate interview interface
- Text-based interview flow
- Browser-based speech-to-text and text-to-speech
- Candidate context extraction
- AI question generation
- AI answer evaluation
- Dynamic interview progression
- Interview stages and difficulty adjustment
- Final assessment generation
- Recruiter dashboard
- Interview Engine
- Ollama integration in progress
- Local Qwen3 4B model testing

### Planned Improvements

**Regular improvements**

- Display generated questions one word at a time to create a smoother, more responsive experience.
- Redis caching to reduce repeated database operations and improve performance.
- Allow recruiters to view interview reports and assessments for invited candidates.
- Google login.
- Screen recording during interviews.
- Camera recording during interviews.

**Advanced improvements (may require paid services or additional infrastructure)**

- More natural and reliable text-to-speech.
- Reduce AI response time when generating questions and evaluating answers.
- Improve agent intelligence so questions follow the interview stage more accurately and adapt better to the information gathered.

## Security

- Never commit `.env` files or API keys.
- Keep authentication and authorization checks on protected routes.
- Validate incoming API requests.
- Avoid exposing candidate information to unauthorized users.
- Rotate any API keys that have been exposed.

Ensure `.gitignore` includes:

```gitignore
node_modules/
.env
.env.*
```

## Disclaimer

Cognivo's AI-generated evaluations and assessments are intended to assist recruiters by organizing and summarizing job-relevant interview evidence.

Final hiring decisions must remain with human recruiters or the hiring team.