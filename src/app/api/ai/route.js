import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
  try {
    const { question } = await req.json();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(
      `You are a helpful tutor.\n\nQuestion: ${question}`
    );

    console.log("FULL RESULT:", JSON.stringify(result, null, 2));

    const response = result.response;

    let text = "";

    if (response.candidates?.length) {
      text = response.candidates[0].content.parts
        .map(p => p.text)
        .join("");
    }

    return Response.json({ answer: text || "No response" });

  } catch (error) {
    console.error("REAL ERROR:", error);

    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
