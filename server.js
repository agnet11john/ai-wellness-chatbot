import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini", // Small, fast model for chat
                messages: [
                    { role: "system", content: "You are a friendly AI wellness coach. Provide mental and physical well-being advice, aligned with SDG 3: Good Health & Well-being." },
                    { role: "user", content: userMessage }
                ],
                temperature: 0.7
            })
        });

        const data = await response.json();
        res.json({ reply: data.choices[0].message.content.trim() });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ reply: "Sorry, I had trouble connecting to AI." });
    }
});

app.listen(3000, () => console.log("✅ Server running at http://localhost:3000"));