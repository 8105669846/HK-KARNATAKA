// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Configuration, OpenAIApi } = require('openai');

// ==== 1. PUT YOUR API KEY HERE ====
const OPENAI_API_KEY = 'sk-...yHYA'; // <<--- paste your OpenAI API Key here

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '2mb' }));

const configuration = new Configuration({ apiKey: OPENAI_API_KEY });
const openai = new OpenAIApi(configuration);

app.post('/chat', async (req, res) => {
  try {
    const { message, history = [], lang = 'en' } = req.body;
    // Compose conversation with minimal history (optional)
    const systemPrompt = {
      en: "You are SALAHE, an AI assistant that helps Indian farmers in simple, local language. Give empathetic, practical, and concise advice about crops, government schemes, markets, and farming help.",
      hi: "आप SALAHE हैं, एक AI सहायक जो सरल हिंदी में किसानों की सहायता करता है। फसल, योजना, बाजार, और फायदे पर सहयोग करें।",
      kn: "ನೀವು SALAHE, ರೈತರಿಗೆ ಸಹಾಯ ಮಾಡುವ ಕನ್ನಡದಲ್ಲಿ ಕೆಲಸ ಮಾಡುವ ಎಐ ಸಹಾಯಕ."
    }[lang] || "You are SALAHE, a friendly farming assistant.";

    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [
        {role: "system", content: systemPrompt},
        ...history.map(m => ({ role: m.who === "user" ? "user" : "assistant", content: m.data })),
        {role: "user", content: message}
      ],
      // You can increase max_tokens for longer answers if you want
      max_tokens: 500,
      temperature: 0.7
    });
    const aiReply = completion.data.choices[0].message.content;
    res.json({ reply: aiReply });
  } catch (e) {
    res.status(500).json({ reply: "Sorry, I could not get a response from the AI. Check your API key or try again." });
  }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`SALAHE AI backend running at http://localhost:${PORT}`));