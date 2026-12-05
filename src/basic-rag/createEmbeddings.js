import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import { EMBEDDING_MODEL_NAME, VECTOR_DIMENSION } from "./config.js";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export async function createEmbeddings(chunks) {
    const response = await ai.models.embedContent({
        model: EMBEDDING_MODEL_NAME,
        contents: chunks,
        config: {
            outputDimensionality: VECTOR_DIMENSION,
        },
    });

    const embeddings = response.embeddings.map(item => item.values);
    return embeddings;
}