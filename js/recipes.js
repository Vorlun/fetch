document.addEventListener("DOMContentLoaded", () => {
  const recipesWrapper = document.querySelector(".recipes-wrapper");
  const viewMoreBtn = document.querySelector(".btn");

  let limit = 6;
  let skip = 0;

  function renderSkeleton(count) {
    for (let i = 0; i < count; i++) {
      const skeleton = document.createElement("div");
      skeleton.className = "skeleton-card";
      skeleton.innerHTML = `
        <div class="skeleton-header">
          <div class="skeleton-title"></div>
        </div>
        <div class="skeleton-body">
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
        </div>
        <div class="skeleton-footer"></div>
      `;
      recipesWrapper.appendChild(skeleton);
    }
  }

  function fetchRecipes(count, append = false) {
    if (!append) {
      recipesWrapper.innerHTML = "";
    }

    renderSkeleton(count);

    fetcher(`recipes?limit=${count}&skip=${skip}`, (err, data) => {
      if (err) {
        console.error("Fetch error:", err);
        return;
      }

      if (!append) {
        recipesWrapper.innerHTML = "";
      } else {
        const allSkeletons = document.querySelectorAll(".skeleton-card");
        allSkeletons.forEach((skel) => skel.remove());
      }

      data?.recipes?.forEach((recipe) => {
        const recipeCard = document.createElement("div");
        recipeCard.className = "recipe-card";
        recipeCard.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}" class="recipe__img" />
        <div class="recipe-body">
          <h5 class="recipe__title">${recipe.name}</h5>
          <p class="recipe__desc">${recipe.instructions[0]}</p>
          <div class="recipe__meta">
            <span>⭐ ${recipe.rating} (${recipe.reviewCount})</span>
            <span>⏱ ${
              recipe.prepTimeMinutes + recipe.cookTimeMinutes
            } min</span>
            <span>🍽 ${recipe.servings} servings</span>
          </div>
        </div>
      `;
        recipesWrapper.appendChild(recipeCard);
      });
    });
  }

  fetchRecipes(limit);

  viewMoreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    skip += 3;
    fetchRecipes(3, true);
  });
});
