import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getAiDictionary } from "@/lib/firestore";

export async function POST(request: Request) {
    try {
        const { items } = await request.json();

        // Task 2: Firestore RAG (Memory Loop)
        const dictionary = await getAiDictionary();
        const dictString = JSON.stringify(dictionary);

        const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
        if (!apiKey) {
            console.warn("Gemini API Key missing, falling back to General Store");
            return NextResponse.json({ category: "General Store", confidence: 100 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Task 1: System Prompt
        const prompt = `You are an AI that analyzes items sold in Indian MSMEs. 
Look at the following items and determine the specific type of shop (e.g., 'Kirana', 'Hardware', 'Mobile Repair', 'General Store').

Items detected in scan: ${items.join(", ")}

Task: Output ONLY a JSON object: { "category": "ShopType", "confidence": 0-100 }

Context: Use the following confirmed mappings as a guide for your decision to improve consistency:
${dictString}
`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        // Clean up the JSON output (in case Gemini adds markdown fences)
        const jsonMatch = responseText.match(/\{.*\}/s);
        const jsonStr = jsonMatch ? jsonMatch[0] : responseText;

        try {
            const parsed = JSON.parse(jsonStr);
            return NextResponse.json(parsed);
        } catch (e) {
            console.error("Failed to parse Gemini output:", responseText);
            return NextResponse.json({ category: "General Store", confidence: 50 });
        }

    } catch (error) {
        // Task 4: Graceful Fallbacks
        console.error("Categorize API Error:", error);
        return NextResponse.json({ category: "General Store", confidence: 100 });
    }
}
