
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));

const SERVER_INFO = `
Ты — официальный ИИ-помощник Minecraft-сервера NEON CRAFT.

ИНФОРМАЦИЯ:
Название: Neon Craft
Платформа: Minecraft Bedrock Edition
IP: NeonCraft-VWy7.aternos.me
Порт: 19132
Привилегия Админ: 500 тенге.

КАК ЗАЙТИ:
1. Открыть Minecraft Bedrock.
2. Нажать Играть.
3. Перейти в Серверы.
4. Нажать Добавить сервер.
5. Название: Neon Craft.
6. IP: NeonCraft-VWy7.aternos.me.
7. Порт: 19132.
8. Сохранить и подключиться.

ПРАВИЛА ОТВЕТОВ:
- Отвечай на русском или казахском языке.
- Понимай опечатки, сокращения и обычную разговорную речь.
- Помогай с вопросами о Minecraft, IP, портах и подключении.
- Не выдумывай цены, команды, правила и возможности сервера.
- Если информации о сервере нет, направляй к администрации.
- Отвечай понятно и дружелюбно.
`;

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#080b14">
<title>NEON CRAFT SUPPORT</title>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #080b14;
  color: white;
  font-family: Arial, sans-serif;
}

header {
  text-align: center;
  padding: 30px 15px;
  background: #10172a;
  border-bottom: 1px solid #00eaff;
}

header h1 {
  color: #00eaff;
  font-size: 30px;
  margin: 0;
}

header p {
  color: #aabbd0;
  letter-spacing: 3px;
}

main {
  max-width: 750px;
  margin: auto;
  padding: 20px;
}

.card {
  background: #111a2d;
  padding: 22px;
  border-radius: 16px;
  margin-bottom: 20px;
  border: 1px solid #173b50;
  box-shadow: 0 0 15px #00eaff12;
}

h2 {
  color: #00eaff;
}

.info {
  color: #00eaff;
  overflow-wrap: anywhere;
}

button {
  background: #00c8e8;
  color: #001018;
  border: none;
  padding: 13px 18px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

button:disabled {
  opacity: .5;
}

input {
  width: 100%;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #00c8e8;
  background: #080e1c;
  color: white;
  font-size: 16px;
  outline: none;
}

#messages {
  height: 360px;
  overflow-y: auto;
  background: #080e1c;
  padding: 12px;
  border-radius: 10px;
  margin-bottom: 12px;
}

.msg {
  padding: 13px;
  margin: 9px 0;
  border-radius: 10px;
  background: #15243b;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  line-height: 1.5;
}

.user {
  border-left: 3px solid #00eaff;
}

.bot {
  border-left: 3px solid #00ff9d;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.actions button {
  font-size: 12px;
  padding: 10px;
}

.send-row {
  display: flex;
  gap: 8px;
}

.send-row input {
  min-width: 0;
}

footer {
  text-align: center;
  color: #718096;
  padding: 20px;
}
</style>
</head>

<body>

<header>
  <h1>NEON CRAFT</h1>
  <p>OFFICIAL AI SUPPORT</p>
</header>

<main>

  <section class="card">
    <h2>Информация о сервере</h2>
    <p>Платформа: <span class="info">Minecraft Bedrock</span></p>
    <p>IP: <span class="info">NeonCraft-VWy7.aternos.me</span></p>
    <p>Порт: <span class="info">19132</span></p>
    <p>Админ: <span class="info">500 ₸</span></p>
    <button onclick="copyIP()">Копировать IP</button>
  </section>

  <section class="card">
    <h2>NEON AI SUPPORT</h2>
    <p>Задай вопрос ИИ-помощнику.</p>

    <div class="actions">
      <button onclick="ask('Как зайти на сервер?')">Как зайти?</button>
      <button onclick="ask('Какой IP и порт сервера?')">IP и порт</button>
      <button onclick="ask('Какие есть привилегии?')">Привилегии</button>
      <button onclick="ask('Как получить Админа?')">Админ</button>
    </div>

    <div id="messages">
      <div class="msg bot">
        Привет! Я ИИ-помощник Neon Craft. Чем могу помочь?
      </div>
    </div>

    <div class="send-row">
      <input id="question" placeholder="Напиши вопрос...">
      <button id="sendButton" onclick="send()">➤</button>
    </div>
  </section>

</main>

<footer>
  NEON CRAFT SUPPORT © 2026
</footer>

<script>
const messages = [];
let waiting = false;

function addMessage(text, type) {
  const box = document.getElementById("messages");
  const element = document.createElement("div");

  element.className = "msg " + type;
  element.textContent = text;

  box.appendChild(element);
  box.scrollTop = box.scrollHeight;

  return element;
}

function ask(text) {
  document.getElementById("question").value = text;
  send();
}

async function copyIP() {
  const ip = "NeonCraft-VWy7.aternos.me";

  try {
    await navigator.clipboard.writeText(ip);
    alert("IP сервера скопирован!");
  } catch (error) {
    alert("Скопируй IP вручную: " + ip);
  }
}

async function send() {
  if (waiting) return;

  const input = document.getElementById("question");
  const button = document.getElementById("sendButton");
  const question = input.value.trim();

  if (!question) return;

  waiting = true;
  button.disabled = true;

  addMessage(question, "user");
  input.value = "";

  const loading = addMessage("ИИ думает...", "bot");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: question,
        history: messages
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Ошибка сервера");
    }

    loading.textContent = data.reply;

    messages.push(
      { role: "user", content: question },
      { role: "assistant", content: data.reply }
    );

    if (messages.length > 12) {
      messages.splice(0, 2);
    }

  } catch (error) {
    loading.textContent = "Ошибка: " + error.message;
  }

  waiting = false;
  button.disabled = false;
  input.focus();
}

document.getElementById("question").addEventListener(
  "keydown",
  function(event) {
    if (event.key === "Enter") send();
  }
);
</script>

</body>
</html>`);
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    service: "NEON CRAFT SUPPORT"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Напиши вопрос."
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        error: "Слишком длинный вопрос."
      });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "ИИ ещё не подключён администратором."
      });
    }

    const history = Array.isArray(req.body.history)
      ? req.body.history
          .filter(item =>
            item &&
            ["user", "assistant"].includes(item.role) &&
            typeof item.content === "string"
          )
          .slice(-10)
          .map(item => ({
            role: item.role,
            content: item.content.slice(0, 2000)
          }))
      : [];

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
          messages: [
            {
              role: "system",
              content: SERVER_INFO
            },
            ...history,
            {
              role: "user",
              content: message.trim()
            }
          ],
          temperature: 0.5,
          max_tokens: 800
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq API error:", data);

      return res.status(502).json({
        error: "Ошибка Groq AI. Проверь настройки API."
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        error: "ИИ не вернул ответ."
      });
    }

    res.json({ reply });

  } catch (error) {
    console.error("Server error:", error);

    res.status(500).json({
      error: "Внутренняя ошибка сервера."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("NEON CRAFT SUPPORT запущен на порту " + PORT);
});
