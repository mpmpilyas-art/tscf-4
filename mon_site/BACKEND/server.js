import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI("AIzaSyBdHvoU_lbE9s9ro14pMfV9cQUyqEMcGh8");
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

app.post("/ask", async (req, res) => {
  try {
    const result = await model.generateContent(req.body.question);
    res.json({ answer: result.response.text() });
  } catch {
    res.json({ answer: "❌ وقع خطأ أثناء الاتصال بـ Gemini" });
  }
});

app.listen(3000, () => console.log("✅ Server Running"));

