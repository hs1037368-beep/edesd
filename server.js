import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json()); // POST request ke liye

// ✅ NASA Solar API
app.get("/get-nasa-data", async (req, res) => {
  const { lat, lon } = req.query;
  try {
    const response = await fetch(
      `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=ALLSKY_SFC_SW_DWN&start=20250101&end=20250130&latitude=${lat}&longitude=${lon}&community=RE&format=JSON&api_key=${process.env.NASA_API_KEY}`
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "NASA API fetch failed" });
  }
});

// ✅ Hugging Face Chatbot API
app.post("/chatbot", async (req, res) => {
  const userInput = req.body.message;
  try {
    const response = await fetch("https://api-inference.huggingface.co/models/your-model", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ inputs: userInput })
    });
    const result = await response.json();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Chatbot API failed" });
  }
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
