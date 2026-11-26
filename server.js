const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const SERVER_INFO = `
Ты — официальный ИИ-помощник Minecraft-сервера NEON CRAFT SUPPORT.

Информация:
Название: Neon Craft
Платформа: Minecraft Bedrock Edition
IP: NeonCraft-VWy7.aternos.me
Порт: 19132
Привилегия Админ: 500 тенге.

Как зайти:
1. Открой Minecraft Bedrock.
2. Нажми Играть.
3. Перейди в раздел Серверы.
4. Нажми Добавить сервер.
5. Название: Neon Craft.
6. IP: NeonCraft-VWy7.aternos.me
7. Порт: 19132.
8. Сохрани и подключись.

Отвечай на русском или казахском языке.
Понимай обычные вопросы, опечатки и сокращения.
Не выдумывай цены, команды, правила и возможности сервера.
Если информации нет, направляй к администрации.
`;

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>NEON CRAFT SUPPORT</title>
<style>
*{box-sizing:border-box}
body{
margin:0;
background:#080b14;
color:white;
font-family:Arial,sans-serif;
}
header{
padding:25px;
text-align:center;
background:#10172a;
border-bottom:1px solid #00eaff;
}
h1{color:#00eaff}
main{
max-width:700px;
margin:auto;
padding:20px;
}
.card{
background:#111a2d;
padding:20px;
border-radius:15px;
margin-bottom:20px;
border:1px solid #173b50;
}
.info{color:#00eaff}
button{
background:#00c8e8;
color:#001018;
border:0;
padding:13px;
border-radius:10px;
font-weight:bold;
cursor:pointer;
}
input{
width:100%;
padding:15px;
border-radius:10px;
border:1px solid #00c8e8;
background:#10172a;
color:white;
margin-top:10px;
}
#messages{
height:350px;
overflow:auto;
background:#080e1c;
padding:12px;
border-radius:10px;
margin-bottom:10px;
}
.msg{
padding:12px;
margin:8px 0;
border-radius:10px;
background:#15243b;
white-space:pre-wrap;
}
.user{border-left:3px solid #00eaff}
.bot{border-left:3px solid #00ff9d}
</style>
</head>
<body>
<header>
<h1>NEON CRAFT</h1>
<p>OFFICIAL AI SUPPORT</p>
</header>
<main>
<div class="card">
<h2>Информация о сервере</h2>
<p>Платформа: <span class="info">Minecraft Bedrock</span></p>
<p>IP: <span class="info">NeonCraft-VWy7.aternos.me</span></p>
<p>Порт: <span class="info">19132</span></p>
<p>Админ: <span class="info">500 ₸</span></p>
<button onclick="copyIP()">Копировать IP</button>
</div>
<div class="card">
<h2>AI SUPPORT</h2>
<div id="messages">
<div class="msg bot">Привет! Я ИИ-помощник Neon Craft. Чем могу помочь?</div>
</div>
<input id="question" placeholder="Напиши свой вопрос...">
<br><br>
<button onclick="send()">Отправить</button>
</div>
</main>
<script>
function copyIP(){
navigator.clipboard.writeText("NeonCraft-VWy7.aternos.me");
alert("IP скопирован!");
}
async function send(){
const input=document.getElementById("question");
const q=input.value.trim();
if(!q)return;
const box=document.getElementById("messages");
box.innerHTML+=`<div class="msg user"></div>`;
box.lastChild.textContent=q;
input.value="";
const loading=document.createElement("div");
loading.className="msg bot";
loading.textContent="ИИ думает...";
box.appendChild(loading);
box.scrollTop=box.scrollHeight;
try{
const r=await fetch("/api/chat",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({message:q})
});
const data=await r.json();
loading.textContent=data.reply||data.error||"Ошибка ответа";
}catch(e){
loading.textContent="Не удалось подключиться к ИИ.";
}
box.scrollTop=box.scrollHeight;
}
</script>
</body>
</html>
`);
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Напиши вопрос." });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({
        error: "Администратор ещё не подключил ИИ."
      });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
          messages: [
            { role: "system", content: SERVER_INFO },
            { role: "user", content: message }
          ],
          temperature: 0.5,
          max_tokens: 800
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error(data);
      return res.status(502).json({
        error: "Ошибка подключения к ИИ. Попробуй позже."
      });
    }

    res.json({
      reply: data.choices?.[0]?.message?.content ||
        "Не удалось получить ответ."
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Внутренняя ошибка сервера." });
  }
});

app.listen(PORT, () => {
  console.log("NEON CRAFT SUPPORT запущен на порту " + PORT);
});