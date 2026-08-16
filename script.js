const cocktails = [
  {
    id: "premier-regard",
    name: "Le Premier Regard",
    icon: "💜",
    short: "Violette • limonade • sucre de canne",
    tagline: "Doux, floral et légèrement pétillant.",
    ingredients: [
      "2 cl de sirop de violette",
      "12 cl de limonade",
      "1 petite touche de sirop de sucre de canne",
      "Quelques glaçons si vous en avez"
    ],
    preparation: "Remplis le verre de glaçons, ajoute le sirop de violette puis le sucre de canne. Termine doucement avec la limonade et mélange légèrement."
  },
  {
    id: "coup-de-foudre",
    name: "Le Coup de Foudre",
    icon: "💗",
    short: "Fruit du dragon • limonade • sucre de canne",
    tagline: "Fruité, frais et très facile à boire.",
    ingredients: [
      "3 cl de sirop de fruit du dragon",
      "12 cl de limonade",
      "1 cl de sirop de sucre de canne",
      "Quelques glaçons si vous en avez"
    ],
    preparation: "Verse le fruit du dragon dans un verre avec des glaçons. Ajoute le sucre de canne puis complète avec la limonade."
  },
  {
    id: "desir",
    name: "Le Désir",
    icon: "🍸",
    short: "Violette • fruit du dragon • limonade",
    tagline: "Le plus intense et le plus coloré de la carte.",
    ingredients: [
      "1,5 cl de sirop de violette",
      "2 cl de sirop de fruit du dragon",
      "10 à 12 cl de limonade",
      "Quelques glaçons si vous en avez"
    ],
    preparation: "Mélange les deux sirops au fond du verre, ajoute des glaçons puis verse la limonade doucement pour garder un joli dégradé."
  },
  {
    id: "intemporel",
    name: "L’Intemporel",
    icon: "🥃",
    short: "Vodka • Coca-Cola",
    tagline: "Simple, classique et efficace.",
    ingredients: [
      "Vodka",
      "Coca-Cola",
      "Quelques glaçons"
    ],
    preparation: "Ajoute des glaçons dans le verre, verse la vodka puis complète avec le Coca-Cola. Mélange légèrement."
  }
];

const list = document.getElementById("cocktailList");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalIcon = document.getElementById("modalIcon");
const modalTagline = document.getElementById("modalTagline");
const modalIngredients = document.getElementById("modalIngredients");
const modalPreparation = document.getElementById("modalPreparation");

function renderCocktails() {
  list.innerHTML = cocktails.map(cocktail => `
    <button class="cocktail-card" data-id="${cocktail.id}">
      <span class="cocktail-icon">${cocktail.icon}</span>
      <span>
        <span class="cocktail-name">${cocktail.name}</span>
        <span class="cocktail-desc">${cocktail.short}</span>
      </span>
      <span class="arrow">›</span>
    </button>
  `).join("");
}

function openCocktail(id) {
  const cocktail = cocktails.find(item => item.id === id);
  if (!cocktail) return;

  modalIcon.textContent = cocktail.icon;
  modalTitle.textContent = cocktail.name;
  modalTagline.textContent = cocktail.tagline;
  modalIngredients.innerHTML = cocktail.ingredients.map(item => `<li>${item}</li>`).join("");
  modalPreparation.textContent = cocktail.preparation;

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

list.addEventListener("click", event => {
  const card = event.target.closest(".cocktail-card");
  if (card) openCocktail(card.dataset.id);
});

document.querySelectorAll("[data-close]").forEach(el => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

renderCocktails();
