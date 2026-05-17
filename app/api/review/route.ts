import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(request: Request) {
  const { code, language } = await request.json();

  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `Review the following ${language} code and provide feedback on correctness, style, and potential improvements:\n\n\`\`\`${language}\n${code}\n\`\`\``,
        },
      ],
    });

    const review = completion.choices[0]?.message?.content ?? "";

    return Response.json({ review });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Unknown error occurred";
    return Response.json({ error: message }, { status: 500 });
  }
}
