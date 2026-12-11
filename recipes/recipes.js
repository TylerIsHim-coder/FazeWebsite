/*
 * Recipe collection: add or edit entries in this array to update the listing.
 * Keep category consistent to have it appear as a filter. Accent is a CSS color
 * used for the card's original, image-free artwork (hex values recommended).
 */
var recipes = [
  {
    title: "Lemony chickpea bowls",
    category: "Lunch",
    prepTime: "20 min",
    description: "Crisp cucumber, warm chickpeas, herbs, and a bright lemon-tahini drizzle come together in an easy bowl.",
    accent: "#e4b84d"
  },
  {
    title: "Roasted tomato toast",
    category: "Breakfast",
    prepTime: "25 min",
    description: "Jammy roasted tomatoes meet creamy ricotta and fresh basil on golden, crunchy toast.",
    accent: "#ee7865"
  },
  {
    title: "Ginger sesame noodles",
    category: "Dinner",
    prepTime: "25 min",
    description: "A savory ginger-sesame sauce coats silky noodles, finished with scallions and a little crunch.",
    accent: "#b6a2df"
  },
  {
    title: "Green goddess grain bowl",
    category: "Lunch",
    prepTime: "30 min",
    description: "A fresh mix of grains and greens with a herby yogurt dressing for a satisfying midday reset.",
    accent: "#72c6a0"
  },
  {
    title: "Cinnamon oat pancakes",
    category: "Breakfast",
    prepTime: "20 min",
    description: "Soft, comforting oat pancakes with cinnamon and fruit for a relaxed start to the day.",
    accent: "#d99461"
  },
  {
    title: "One-pan lemon orzo",
    category: "Dinner",
    prepTime: "35 min",
    description: "Tender orzo simmers with lemon, greens, and a handful of pantry staples in one pan.",
    accent: "#78b9cf"
  }
];

(function () {
  "use strict";

  var grid = document.getElementById("recipe-grid");
  var search = document.getElementById("recipe-search");
  var category = document.getElementById("recipe-category");
  var empty = document.getElementById("recipes-empty");
  var count = document.getElementById("recipe-count");

  if (!grid || !search || !category || !empty || !count) return;

  var categories = Array.from(new Set(recipes.map(function (recipe) {
    return recipe.category;
  }))).sort();

  categories.forEach(function (name) {
    var option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    category.appendChild(option);
  });

  function render() {
    var query = search.value.trim().toLocaleLowerCase();
    var selectedCategory = category.value;
    var matches = recipes.filter(function (recipe) {
      var searchable = [recipe.title, recipe.category, recipe.description].join(" ").toLocaleLowerCase();
      return searchable.indexOf(query) !== -1 &&
        (selectedCategory === "all" || recipe.category === selectedCategory);
    });

    grid.replaceChildren();
    matches.forEach(function (recipe) {
      var card = document.createElement("article");
      card.className = "recipe-card";
      card.style.setProperty("--recipe-accent", recipe.accent);

      var artwork = document.createElement("div");
      artwork.className = "recipe-card-art";
      artwork.setAttribute("aria-hidden", "true");
      var artLabel = document.createElement("span");
      artLabel.textContent = "made for the moment";
      artwork.appendChild(artLabel);

      var body = document.createElement("div");
      body.className = "recipe-card-body";
      var meta = document.createElement("div");
      meta.className = "recipe-card-meta";
      var categoryLabel = document.createElement("span");
      categoryLabel.textContent = recipe.category;
      var prep = document.createElement("span");
      prep.textContent = recipe.prepTime;
      meta.append(categoryLabel, prep);

      var title = document.createElement("h3");
      title.textContent = recipe.title;
      var description = document.createElement("p");
      description.textContent = recipe.description;
      body.append(meta, title, description);
      card.append(artwork, body);
      grid.appendChild(card);
    });

    count.textContent = matches.length + (matches.length === 1 ? " recipe" : " recipes");
    empty.hidden = matches.length > 0;
    grid.hidden = matches.length === 0;
  }

  search.addEventListener("input", render);
  category.addEventListener("change", render);
  render();
})();
