const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    const bgColor = randomBg()
    document.body.style.background = bgColor;
    showColor(bgColor);
});

function randomBg() {
    const color = `hsl(${Math.floor(Math.random() * 360)}, 100%, 50%)`
    return color
}

function showColor(color) {
    let text = document.getElementById('color-display');

    if (!text) {
        text = document.createElement('div');
        text.classList.add('active');
        text.id = 'color-display';
        document.body.appendChild(text);
    }
   

    text.innerHTML = `<p>${color}</p>`;
}