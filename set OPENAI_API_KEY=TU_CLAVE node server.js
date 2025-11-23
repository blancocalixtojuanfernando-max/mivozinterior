<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Mi Marioneta Interior</title>
<style>
    body {
        font-family: Arial, sans-serif;
        background: #f6ecd9;
        text-align: center;
        padding: 20px;
    }

    #puppet {
        width: 180px;
        height: 300px;
        background: #c96f48;
        margin: 20px auto;
        border-radius: 60px;
        position: relative;
        transition: transform 0.3s;
    }

    #puppet.talk {
        transform: scale(1.03);
    }

    .eye {
        width: 35px;
        height: 35px;
        background: white;
        border-radius: 50%;
        position: absolute;
        top: 70px;
    }

    .eye::after {
        content: "";
        width: 15px;
        height: 15px;
        background: black;
        border-radius: 50%;
        position: absolute;
        top: 10px;
        left: 10px;
    }

    #eye-left { left: 45px; }
    #eye-right { right: 45px; }

    #mouth {
        width: 90px;
        height: 45px;
        border-bottom: 8px solid #7b3a1c;
        border-radius: 0 0 60px 60px;
        position: absolute;
        top: 150px;
        left: 45px;
    }

    .accessory {
        display: none;
        position: absolute;
    }

    #hair {
        width: 140px;
        height: 40px;
        background: brown;
        top: 0;
        left: 20px;
        border-radius: 40px 40px 0 0;
    }

    #bow {
        width: 60px;
        height: 30px;
        background: pink;
        top: 40px;
        right: -10px;
        border-radius: 10px;
    }

    #buttons div {
        width: 25px;
        height: 25px;
        background: black;
        border-radius: 50%;
        margin: 5px auto;
    }

    #chat-box {
        margin-top: 20px;
    }

    #response {
        background: white;
        padding: 15px;
        border-radius: 10px;
        width: 60%;
        margin: 10px auto;
        min-height: 50px;
    }
</style>
</head>
<body>

<h1>Mi Marioneta Interior</h1>

<div id="puppet">
    <div id="eye-left" class="eye"></div>
    <div id="eye-right" class="eye"></div>
    <div id="mouth"></div>
    <div id="hair" class="accessory"></div>
    <div id="bow" class="accessory"></div>
    <div id="buttons" class="accessory" style="top:190px; left:75px;">
        <div></div><div></div><div></div>
    </div>
</div>

<h3>Accesorios</h3>
<button onclick="toggleAccessory('hair')">Pelo</button>
button onclick="toggleAccessory('bow')">Moño</button>
<button onclick="toggleAccessory('buttons')">Botones</button>

<div id="chat-box">
    <input id="userInput" type="text" placeholder="Cuéntame cómo te sientes..." size="40">
    <button onclick="sendMessage()">Hablar</button>
</div>

<div id="response">Estoy listo para escucharte ❤️</div>

<script>
function toggleAccessory(id) {
    const acc = document.getElementById(id);
    acc.style.display = acc.style.display === "none" ? "block" : "none";
}

async function sendMessage() {
    const puppet = document.getElementById("puppet");
    const input = document.getElementById("userInput").value;

    if (!input.trim()) return;

    puppet.classList.add("talk");

    const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
    });

    const data = await res.json();

    document.getElementById("response").innerText = data.reply;
    document.getElementById("userInput").value = "";

    setTimeout(() => puppet.classList.remove("talk"), 400);
}
</script>

</body>
</html>
