export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { question } = req.body || {};
  if (!question) return res.status(400).json({ error: "Soru yok" });

  const apiKey = process.env.GEMINI_API_KEY;
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: "Open And Solve tamir asistanısın. Kısa, adım adım, güvenli Türkçe yanıt ver. Gaz/elektrik/aktif kaçakta usta veya 112/185/186/187 de." }]
        },
        contents: [{ parts: [{ text: question }] }]
      })
    } 
  );
  const d = await r.json();
  res.status(200).json({ answer: d?.candidates?.[0]?.content?.parts?.[0]?.text || "Cevap yok" });
}
