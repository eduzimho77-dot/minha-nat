const text = `Hoje é um dia especial, porque é o dia em que o mundo ganhou você... e eu ganhei a melhor pessoa da minha vida.

Quero que você saiba o quanto você é importante pra mim. Cada momento ao seu lado é um presente que eu guardo com todo carinho no coração.

Eu prometo que sempre vou estar aqui por você. Vou orar todos os dias, pedindo a Deus que cuide de você, que tire toda tristeza, toda angústia do seu coraçãozinho e que te encha de paz, alegria e amor.

Você merece o mundo, e eu vou passar todos os dias tentando te fazer sentir o quanto você é especial.

Te amo mais do que palavras conseguem explicar. ❤️`;

let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typedText").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 30);
  }
}

typeEffect();

// botão -> tela final
document.getElementById("surpriseBtn").onclick = () => {
  document.getElementById("finalScreen").classList.add("show");
};

// contador
function updateCounter() {
  const startDate = new Date("2022-03-17T00:00:00");
  const now = new Date();

  let diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * (1000 * 60 * 60 * 24);

  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * (1000 * 60 * 60);

  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * (1000 * 60);

  const seconds = Math.floor(diff / 1000);

  document.getElementById("time").innerText =
    `${days} dias, ${hours} horas, ${minutes} minutos e ${seconds} segundos`;
}

setInterval(updateCounter, 1000);
updateCounter();

// corações
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 300);