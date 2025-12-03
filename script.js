const cards = [
    { name: "O Mago", emoji: "🪄" },
    { name: "A Lua", emoji: "🌙" },
    { name: "O Sol", emoji: "☀️" },
    { name: "A Sacerdotisa", emoji: "🔮" },
    { name: "A Torre", emoji: "⚡" }
];

document.getElementById("drawBtn").addEventListener("click", async () => {
    const card = cards[Math.floor(Math.random() * cards.length)];
    document.getElementById("cardName").textContent = card.name;
    document.getElementById("cardEmoji").textContent = card.emoji;

    // Chamar a IA para interpretar
    const question = document.getElementById("userQuestion").value;
    const reading = await getCardReading(card.name, question);
    document.getElementById("cardReading").textContent = reading;

    document.getElementById("cardContainer").classList.remove("hidden");
});

// Função que chama a OpenAI GPT para gerar a leitura
async function getCardReading(cardName, userQuestion) {
    const prompt = `Explique de forma simples o significado da carta "${cardName}" ${
        userQuestion ? "em relação à pergunta: " + userQuestion : ""
    }`;

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer SUA_API_KEY_AQUI`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: prompt }]
            })
        });

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (err) {
        return "Erro ao gerar leitura, tente novamente.";
    }
}
