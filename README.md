# 🎬 AI Movie Dialogue Studio

A professional AI-powered movie scene dialogue generator built with **vanilla HTML, CSS & JavaScript**, calling the **Anthropic Claude API** directly from the browser.

---

## 📁 Project Structure

```
movie-dialogue-generator/
├── index.html   ← Main app layout
├── style.css    ← All styles (dark cinematic theme)
├── app.js       ← Logic + Anthropic API integration
└── README.md    ← This file
```

---

## 🚀 How to Run in VS Code

### Option 1 — Live Server (Recommended)

1. Open VS Code and open the `movie-dialogue-generator/` folder
2. Install the **Live Server** extension by Ritwick Dey (if not already installed):
   - Press `Ctrl+Shift+X` → search "Live Server" → Install
3. Right-click `index.html` → **"Open with Live Server"**
4. The app opens at `http://127.0.0.1:5500`

### Option 2 — Open Directly in Browser

1. Simply double-click `index.html` or drag it into your browser
2. Note: Streaming may work slightly differently on `file://` protocol; Live Server is preferred

---

## 🔑 API Key Setup

1. Get your free API key from: https://console.anthropic.com
2. In the app, paste your key into the **"Anthropic API Key"** field at the top
3. Click **Save Key** — it is stored only in your browser's sessionStorage (never sent anywhere else)
4. The key clears automatically when you close the browser tab

---

## ✨ Features

| Feature | Description |
|---|---|
| **Claude AI Streaming** | Dialogue streams word-by-word in real time |
| **10 Genres** | Noir, Thriller, Sci-Fi, Romance, Drama, Comedy, Horror, Western, Fantasy, Historical |
| **10 Tones** | Tense, Heartbreaking, Sardonic, Passionate, Melancholic, Comedic, etc. |
| **3 Lengths** | Short (4–6 lines), Medium (8–12), Long (15–20) |
| **5 Language Styles** | Cinematic, Naturalistic, Sharp/Witty, Poetic, Minimalist |
| **Quick Scene Starters** | 6 pre-built cinematic scenarios to auto-fill all fields |
| **Copy & Regenerate** | One-click copy to clipboard, regenerate with same settings |
| **Screenplay Format** | Output uses proper ACTION beats + CHARACTER NAME format |

---

## 🛠 Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES2020+)
- **AI Model**: `claude-sonnet-4-20250514` via Anthropic Messages API
- **Streaming**: Server-Sent Events (SSE) for real-time text
- **Fonts**: Playfair Display + DM Sans (Google Fonts)
- **No frameworks, no build tools, no dependencies**

---

## 🔧 Customization

### Change the AI Model
In `app.js`, find:
```js
model: 'claude-sonnet-4-20250514',
```
Replace with any Anthropic model string.

### Add More Genres or Tones
In `app.js`, edit the `GENRES` array or `TONES` array at the top of the file.

### Add More Inspiration Scenes
In `app.js`, add objects to the `INSPIRATIONS` array:
```js
{
  label: 'Your Scene Name',
  charA: 'First character description',
  charB: 'Second character description',
  setting: 'Where the scene takes place',
  objective: 'What happens in the scene'
}
```

### Change Max Tokens / Response Length
In `app.js`, find `max_tokens: 1000` and increase for longer dialogues.

---

## 🌐 CORS Note

The Anthropic API supports direct browser access when you include:
```
'anthropic-dangerous-direct-browser-access': 'true'
```
This header is already included in `app.js`. Your key stays in your browser only.

---

## 📄 License

MIT — free to use and modify.
