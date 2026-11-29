import dotenv from "dotenv";
dotenv.config();
import { GoogleGenAI } from "@google/genai";
// import { generateWithOllama } from "../LLM/ollamaService.js";
import contextExtractorAgentPrompt from "../AgentsPrompts/contextExtractorAgent.prompt.js";

const ai = new GoogleGenAI({
  apiKey: process.env.CONTEXT_EXTRACTOR_API_KEY,
});

const extractContext = async ({ candidateAnswer, jobRequirements }) => {
  try {
    const runtimeContext = `
    Candidate Answer:
    ${candidateAnswer || "Not provided"}

    Job Requirements:
    ${jobRequirements || "Not provided"}
    `;

    const prompt = `
    ${contextExtractorAgentPrompt}

    Here is the candidate's introduction answer:

    ${runtimeContext}
    `;

    // const response = await generateWithOllama(prompt);
    // const extractedContext = JSON.parse(response.message.content);

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const generatedContext = JSON.parse(response.text);

    return generatedContext;
  } catch (error) {
    console.error("Context Extractor Agent Error:", error);

    throw error;
  }
};

export { extractContext };
