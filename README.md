# 🤖 ChatAI Backend

Backend API for my **ChatAI application** built using **Node.js and Express.js**.

This server handles requests from the frontend and sends them to the AI API to generate responses.

---

## ✨ Features

- 🤖 AI chat API
- 💬 Question and answer functionality
- 🔗 Frontend to backend API connection
- ⚡ Express.js server
- 🌐 CORS enabled
- 🚀 Vercel deployment support

---

## 🛠️ Technologies Used

- 🟢 Node.js
- 🚂 Express.js
- 🤖 OpenAI API
- 🌐 REST API
- 📦 npm
- ▲ Vercel

---

## 📂 Project Structure

```text
chatAi_Backend/
│
├── 📄 index.js
├── 📄 package.json
├── 📄 package-lock.json
├── 📄 vercel.json
├── 📄 .gitignore
└── 🖼️ wg.png
```

---

## 🔄 How It Works

```text
Frontend
   ↓
Backend API
   ↓
OpenAI API
   ↓
AI Response
   ↓
Frontend
```

The frontend sends the user's question to the backend.  
The backend processes the request and returns the AI-generated response.

---

## ⚙️ Setup

### Clone Repository

```bash
git clone https://github.com/Karans2005/chatAi_Backend.git
```

### Install Dependencies

```bash
npm install
```

### Run Server

```bash
node index.js
```

---

## 🔐 Environment Variables

Create a `.env` file and add your API key:

```env
OPENAI_API_KEY=your_api_key
```

**Don't upload your API key to GitHub.**

---

## 🚀 Deployment

The backend can be deployed using **Vercel**.

The project includes:

```text
vercel.json
```

for deployment configuration.

---

## 👨‍💻 Author

**Harsh Kumar Sahu**

MERN Stack Developer 🚀

---

⭐ If you find this project useful, feel free to give it a star!
