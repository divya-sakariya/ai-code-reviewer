# AI Code Reviewer

An AI-powered code review tool built with **Next.js** and the **OpenAI API**. Paste your code, pick a language, and get instant, detailed feedback on quality, best practices, performance, and security.

**Live Demo:** [https://ai-code-reviewer-gamma-three.vercel.app](https://ai-code-reviewer-gamma-three.vercel.app)

---

## Features

- Instant AI-generated code feedback
- Supports 8 programming languages: JavaScript, TypeScript, Python, Rust, Go, Java, C++, C#
- Structured review covering readability, performance, security, and best practices
- Built on Next.js App Router with server-side API routes
- Clean, minimal UI — paste code, pick a language, get a review

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14+ (App Router) |
| AI Provider | OpenAI API |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js `18.x` or higher
- An [OpenAI API key](https://platform.openai.com/api-keys)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-code-reviewer.git
cd ai-code-reviewer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root of the project:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Never commit your `.env.local` file. It is already included in `.gitignore`.

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
ai-code-reviewer/
├── app/
│   ├── api/
│   │   └── review/
│   │       └── route.ts        # OpenAI API route handler
│   ├── globals.css
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main UI page
├── public/
├── .env.local                  # Environment variables (not committed)
├── next.config.js
├── eslint.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

## How It Works

1. User pastes code into the editor and selects the programming language
2. On submit, a `POST` request is sent to `/api/review`
3. The API route constructs a prompt and calls the OpenAI Chat Completions endpoint
4. The response is returned and rendered as structured feedback in the UI

```
User Input → Next.js API Route → OpenAI API → Structured Review → UI
```

---

## Supported Languages

- JavaScript
- TypeScript
- Python
- Rust
- Go
- Java
- C++
- C#

---

## Deployment

The project is live on Vercel.

**Live URL:** [https://ai-code-reviewer-gamma-three.vercel.app](https://ai-code-reviewer-gamma-three.vercel.app)

To deploy your own instance:

1. Push the repository to GitHub
2. Import into [Vercel](https://vercel.com/)
3. Add `OPENAI_API_KEY` under Settings > Environment Variables
4. Deploy

---

## Configuration

You can customize the model and behavior in `lib/openai.ts`:

```ts
const response = await openai.chat.completions.create({
  model: "gpt-4",           // or "gpt-3.5-turbo" for faster responses
  max_tokens: 1500,
  temperature: 0.3,
});
```

---

## Security

- The API key is stored server-side only and never exposed to the browser
- Input is sanitized before being sent to the OpenAI API
- Rate limiting is recommended for production use

---

## Roadmap

- [ ] Streaming response support
- [ ] Language auto-detection
- [ ] Review history
- [ ] GitHub PR integration
- [ ] Export review as Markdown or PDF

---

## License

This project is licensed under the [MIT License](./LICENSE).

---

## Author

Built by [Divya Sakariya](ithub.com/divya-sakariya)
