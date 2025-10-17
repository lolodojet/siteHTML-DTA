const produtos = [
  { nome: "Ração Multi Raças - Filhotes - 10,1kg", descricao: "- Sabor carne", preco: "R$ 99,90", imagem: "img/filhote.jpg" },
  { nome: "Ração Golden Mega - Adultos de Raça Grande - 15kg", descricao: "- Sabor frango e arroz", preco: "R$ 149,90", imagem: "img/golden.jpg" },
  { nome: "Brinquedo Interativo para Gatos", descricao: "- Arranhador com bolinha", preco: "R$ 69,90", imagem: "img/brinquedo.jpeg" },
  { nome: "Brinquedo Abacate Catnip para Gatos", descricao: "- Erva Gato Natural", preco: "R$ 19,90", imagem: "img/catnip.jpeg" },
  { nome: "Ração úmida Whiskas - Gatos Adultos - 85g", descricao: "- Sabor Atum", preco: "R$ 2,90", imagem: "img/gato.jpg" },
  { nome: "Brinquedo Bola Porta Petisco", descricao: "- Para Cachorro", preco: "R$ 29,90", imagem: "img/cachorro.jpeg" }
];

const slider = document.querySelector("#cards-slider");

// 1️⃣ Criar cards
produtos.forEach(produto => {
  const li = document.createElement("li");
  li.classList.add("card");
  li.innerHTML = `
    <img src="${produto.imagem}" alt="${produto.nome}">
    <h3>${produto.nome}</h3>
    <p>${produto.descricao}</p>
    <span>${produto.preco}</span>
  `;
  slider.appendChild(li);
});

// 2️⃣ Duplicar para infinito
const originalCards = [...slider.children];
originalCards.forEach(card => {
  const clone = card.cloneNode(true);
  slider.appendChild(clone);
});

// 3️⃣ Configuração inicial
let pos = 0;
const card = document.querySelector(".card");
const cardWidth = card.offsetWidth + 15; // largura + margem

// 4️⃣ Função de movimentação infinita
function moverSlider(direcao) {
  const sliderWrapper = document.querySelector(".slider-wrapper");
  const totalWidth = slider.scrollWidth / 2; // metade porque duplicou
  pos += direcao * cardWidth;

  slider.style.transition = "transform 0.3s ease";
  slider.style.transform = `translateX(${-pos}px)`;

  if(pos >= totalWidth) {
    setTimeout(() => {
      slider.style.transition = "none";
      pos = 0;
      slider.style.transform = `translateX(${-pos}px)`;
    }, 300);
  }

  if(pos < 0) {
    setTimeout(() => {
      slider.style.transition = "none";
      pos = totalWidth - cardWidth;
      slider.style.transform = `translateX(${-pos}px)`;
    }, 300);
  }
}

// 5️⃣ Botões
document.querySelector(".slider-btn.next").addEventListener("click", () => moverSlider(1));
document.querySelector(".slider-btn.prev").addEventListener("click", () => moverSlider(-1));
