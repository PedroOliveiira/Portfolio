const frases = [
    "Cada linha de código te deixa mais perto do seu objetivo.",
    "Persistência é o maior superpoder de um programador.",
    "O erro de hoje é o aprendizado de amanhã.",
    "Quem domina a lógica, domina qualquer linguagem.",
    "Programar é transformar ideias em realidade."
];

const botao = document.getElementById("btn-frase");
const area = document.getElementById("frase");

botao.addEventListener("click", () => {
    const aleatoria = frases[Math.floor(Math.random() * frases.length)];
    area.textContent = aleatoria;
});
