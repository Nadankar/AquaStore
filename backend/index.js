
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

app.get("/", (req, res) => {
    res.json({ message: "AquaStore backend is running!" });
});

app.post("/api/generate-caption", async (req, res) => {
    try {
        const { productName, details } = req.body;

        if (!productName) {
            return res.status(400).json({
                error: "Product name is required",
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `You are a social media content writer for AquaStore.

Create a short, attractive Instagram caption.

Product name: ${productName}
Product details: ${details || "No additional details provided"}

Rules:
- Use only the information provided above.
- Never invent product features, benefits, specifications, or guarantees.
- Do not make unsupported claims.
- Include a natural call to action.
- Add 3-5 relevant hashtags.
- Keep the caption engaging and concise.
- If details are missing, write a general promotional caption.

Return only the caption.`,
        });

        res.json({
            success: true,
            caption: response.text,
        });

    } catch (error) {
        console.error("Gemini error:", error.message);

        res.status(500).json({
            error: error.message,
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
