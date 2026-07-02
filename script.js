function rollDice() {
    const dice = document.getElementById("dice");
    const result = document.getElementById("result");

    const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

    const player = Math.floor(Math.random() * 6);
    const computer = Math.floor(Math.random() * 6);

    dice.innerHTML = `
        <p>👤 You: ${diceFaces[player]}</p>
        <p>💻 Computer: ${diceFaces[computer]}</p>
    `;

    if (player > computer) {
        result.innerHTML = "🎉 You Win! 🏆";
    } else if (player < computer) {
        result.innerHTML = "💻 Computer Wins! 😢";
    } else {
        result.innerHTML = "🤝 It's a Draw!";
    }
}