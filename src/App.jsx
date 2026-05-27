import { useState } from "react"

function App() {
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)
  const [moodboard, setMoodboard] = useState(null)

  const generateMoodboard = async () => {
    if (!prompt.trim()) return
    setLoading(true)

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
  },
  body: JSON.stringify({
    model: "llama-3.3-70b-versatile",
    max_tokens: 1000,
    messages: [
      {
        role: "user",
        content: `You are a creative director. Given this mood/theme: "${prompt}", generate a moodboard in JSON format only. No explanation, no markdown, just raw JSON.

Return exactly this structure:
{
  "title": "mood board title",
  "palette": ["#hexcolor1", "#hexcolor2", "#hexcolor3", "#hexcolor4", "#hexcolor5"],
  "fonts": ["Font Name 1", "Font Name 2"],
  "keywords": ["word1", "word2", "word3", "word4", "word5", "word6"],
  "scenes": [
    { "title": "Scene title", "description": "A vivid 2-sentence visual description" },
    { "title": "Scene title", "description": "A vivid 2-sentence visual description" },
    { "title": "Scene title", "description": "A vivid 2-sentence visual description" },
    { "title": "Scene title", "description": "A vivid 2-sentence visual description" }
  ],
  "emotion": "one word emotion",
  "tagline": "a short poetic tagline for this mood"
}`
      }
    ]
  })
})

const data = await response.json()
const text = data.choices[0].message.content
const clean = text.replace(/```json|```/g, "").trim()
const parsed = JSON.parse(clean)
setMoodboard(parsed)
setLoading(false)
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8 font-sans">
      {/* Header */}
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold tracking-tight mb-2">MoodBoard AI</h1>
        <p className="text-neutral-400 mb-10 text-lg">Type a vibe. Get a mood board.</p>

        {/* Input */}
        <div className="flex gap-3 mb-16">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generateMoodboard()}
            placeholder="e.g. rainy Tokyo café, desert sunset, dark academia..."
            className="flex-1 bg-neutral-900 border border-neutral-700 rounded-xl px-5 py-4 text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400 text-lg"
          />
          <button
            onClick={generateMoodboard}
            disabled={loading}
            className="bg-white text-black font-semibold px-8 py-4 rounded-xl hover:bg-neutral-200 transition disabled:opacity-50 text-lg"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {/* Moodboard Output */}
        {moodboard && (
          <div className="space-y-10">

            {/* Title + Tagline */}
            <div>
              <h2 className="text-4xl font-bold">{moodboard.title}</h2>
              <p className="text-neutral-400 italic mt-2 text-xl">"{moodboard.tagline}"</p>
            </div>

            {/* Color Palette */}
            <div>
              <h3 className="text-sm uppercase tracking-widest text-neutral-500 mb-3">Color Palette</h3>
              <div className="flex gap-3">
                {moodboard.palette.map((color, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div
                      className="w-16 h-16 rounded-xl shadow-lg"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-xs text-neutral-400">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Keywords */}
            <div>
              <h3 className="text-sm uppercase tracking-widest text-neutral-500 mb-3">Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {moodboard.keywords.map((word, i) => (
                  <span key={i} className="bg-neutral-800 px-4 py-2 rounded-full text-sm text-neutral-200">
                    {word}
                  </span>
                ))}
              </div>
            </div>

            {/* Scenes Grid */}
            <div>
              <h3 className="text-sm uppercase tracking-widest text-neutral-500 mb-3">Visual Scenes</h3>
              <div className="grid grid-cols-2 gap-4">
                {moodboard.scenes.map((scene, i) => (
                  <div
                    key={i}
                    className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-600 transition"
                    style={{ borderLeftColor: moodboard.palette[i], borderLeftWidth: "4px" }}
                  >
                    <h4 className="font-semibold text-lg mb-2">{scene.title}</h4>
                    <p className="text-neutral-400 text-sm leading-relaxed">{scene.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Emotion + Fonts */}
            <div className="flex gap-6">
              <div className="bg-neutral-900 rounded-2xl p-6 flex-1 border border-neutral-800">
                <h3 className="text-sm uppercase tracking-widest text-neutral-500 mb-2">Core Emotion</h3>
                <p className="text-3xl font-bold">{moodboard.emotion}</p>
              </div>
              <div className="bg-neutral-900 rounded-2xl p-6 flex-1 border border-neutral-800">
                <h3 className="text-sm uppercase tracking-widest text-neutral-500 mb-2">Typography</h3>
                {moodboard.fonts.map((font, i) => (
                  <p key={i} className="text-xl font-medium text-neutral-200">{font}</p>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}

export default App