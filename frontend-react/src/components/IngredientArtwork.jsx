const ingredientAssets = {
  manzana: "apple",
  apple: "apple",
  platano: "banana",
  banana: "banana",
  alubia: "beans",
  judia: "beans",
  beans: "beans",
  ternera: "beef",
  carne: "beef",
  beef: "beef",
  pan: "bread",
  bread: "bread",
  mantequilla: "butter",
  butter: "butter",
  col: "cabbage",
  repollo: "cabbage",
  cabbage: "cabbage",
  zanahoria: "carrot",
  carrot: "carrot",
  queso: "cheese",
  cheese: "cheese",
  pollo: "chicken",
  chicken: "chicken",
  garbanzo: "chickpea",
  chickpea: "chickpea",
  pepino: "cucumber",
  cucumber: "cucumber",
  berenjena: "eggplant",
  eggplant: "eggplant",
  huevo: "eggs",
  eggs: "eggs",
  pescado: "fish",
  fish: "fish",
  ajo: "garlic",
  garlic: "garlic",
  limon: "lemon",
  lemon: "lemon",
  lenteja: "lentil",
  lentil: "lentil",
  lechuga: "lettuce",
  lettuce: "lettuce",
  leche: "milk",
  milk: "milk",
  cebolla: "onion",
  onion: "onion",
  naranja: "orange",
  orange: "orange",
  patata: "potato",
  papa: "potato",
  potato: "potato",
  arroz: "rice",
  rice: "rice",
  espinaca: "spinach",
  spinach: "spinach",
  tomate: "tomato",
  tomato: "tomato",
  yogur: "yogurt",
  yogurt: "yogurt",
};

function normalizeVisualName(name) {
  return String(name || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function IngredientArtwork({ name, size = "md", className = "" }) {
  const normalized = normalizeVisualName(name);
  const asset = ingredientAssets[normalized] || (normalized && Object.entries(ingredientAssets)
    .find(([alias]) => normalized.includes(alias))?.[1]) || "neutral";

  return (
    <span className={`ingredient-art ingredient-art-${size} ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 100 100" width="100" height="100" preserveAspectRatio="xMidYMid meet" focusable="false">
        <use href={`/ingredients.svg#${asset}`} />
      </svg>
    </span>
  );
}
