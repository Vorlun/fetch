document.addEventListener("DOMContentLoaded", () => {
  const productWrapper = document.querySelector(".product-wrapper");
  const commentWrapper = document.querySelector(".comments-wrapper");
  const userWrapper = document.querySelector(".user-wrapper");
  const postsWrapper = document.querySelector(".posts-wrapper");
  const recipesWrapper = document.querySelector(".recipes-wrapper");

  //product

  for (let i = 0; i < 3; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "skeleton-card";
    skeleton.innerHTML = `
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-title"></div>
        <div class="skeleton-desc"></div>
      </div>
      <div class="skeleton-foot">
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
      </div>
    `;
    productWrapper.appendChild(skeleton);
  }

  fetcher("products?limit=3", (err, data) => {
    if (err) {
      console.error("Fetch error:", err);
      return;
    }

    productWrapper.innerHTML = "";

    data?.products?.forEach((item) => {
      const productCard = document.createElement("div");
      productCard.className = "product-card";
      productCard.innerHTML = `
          <img src="${item.thumbnail}" alt="${item.title}" />
          <div class="product-body">
            <h5 class="product__title">${item.title}</h5>
            <p class="product__desc">${item.description}</p>
          </div>
          <div class="product-foot">
            <p>⭐ ${item.rating}</p>
            <p>$${item.price}</p>
          </div>
        `;
      productWrapper.appendChild(productCard);
    });
  });

  //user

  for (let i = 0; i < 3; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "skeleton-card";
    skeleton.innerHTML = `
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-title"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
      </div>
    `;
    userWrapper.appendChild(skeleton);
  }

  fetcher("users?limit=3", (err, data) => {
    if (err) {
      console.error("Fetch error:", err);
      return;
    }

    userWrapper.innerHTML = "";

    data?.users?.forEach((user) => {
      const userCard = document.createElement("div");
      userCard.className = "user-card";
      userCard.innerHTML = `
        <img src="${user.image}" alt="${user.firstName}" />
        <div class="user-body">
          <h5 class="user__name">${user.firstName} ${user.lastName}</h5>
          <p>Age: ${user.age}</p>
          <p>Gender: ${user.gender}</p>
          <p>✉ ${user.email}</p>
          <p>📞 ${user.phone}</p>
        </div>
      `;
      userWrapper.appendChild(userCard);
    });
  });

  //comment

  for (let i = 0; i < 3; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "skeleton-card";
    skeleton.innerHTML = `
      <div class="skeleton-body">
        <div class="skeleton-title"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
      </div>
    `;
    commentWrapper.appendChild(skeleton);
  }

  fetcher("comments?limit=3", (err, data) => {
    if (err) {
      console.error("Fetch error:", err);
      return;
    }

    commentWrapper.innerHTML = "";

    data?.comments?.forEach((comment) => {
      const commentCard = document.createElement("div");
      commentCard.className = "comments-card";
      commentCard.innerHTML = `
        <div class="comments-body">
          <h5 class="comment__text">${comment.body}</h5>
          <p class="comment__likes">❤ ${comment.likes} Likes</p>
        </div>
        <div class="comment-full_name">${comment.user.fullName}</div>
      `;
      commentWrapper.appendChild(commentCard);
    });
  });

  //post

  for (let i = 0; i < 3; i++) {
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
    postsWrapper.appendChild(skeleton);
  }

  fetcher("posts?limit=3", (err, data) => {
    if (err) {
      console.error("Fetch error:", err);
      return;
    }

    postsWrapper.innerHTML = "";

    data?.posts?.forEach((post) => {
      const postCard = document.createElement("div");
      postCard.className = "post-card";
      postCard.innerHTML = `
      <div class="post__header">
        <h5 class="post__title">${post.title}</h5>
      </div>
      <div class="post__body">
        <p>${post.body}</p>
      </div>
      <div class="post__footer">
        <span class="post__author">By User ${post.userId}</span>
        <div class="post__stats">
          <span>👍 ${post.reactions.likes}</span>
          <span>👎 ${post.reactions.dislikes}</span>
          <span>👀 ${post.views}</span>
        </div>
      </div>
    `;
      postsWrapper.appendChild(postCard);
    });
  });

  //recipe

  for (let i = 0; i < 3; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "skeleton-card";
    skeleton.innerHTML = `
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-title"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
      </div>
    `;
    recipesWrapper.appendChild(skeleton);
  }

  fetcher("recipes?limit=3", (err, data) => {
    if (err) {
      console.error("Fetch error:", err);
      return;
    }

    recipesWrapper.innerHTML = "";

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
});
