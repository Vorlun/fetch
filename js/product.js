document.addEventListener("DOMContentLoaded", () => {
  const productWrapper = document.querySelector(".product-wrapper");
  const viewMoreBtn = document.querySelector(".btn");

  let limit = 6;
  let skip = 0; 

  function renderSkeleton(count) {
    for (let i = 0; i < count; i++) {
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
  }

  function fetchProducts(count, append = false) {
    if (!append) {
      productWrapper.innerHTML = ""; 
    }

    renderSkeleton(count);

    fetcher(`products?limit=${count}&skip=${skip}`, (err, data) => {
      if (err) {
        console.error("Fetch error:", err);
        return;
      }

      if (!append) {
        productWrapper.innerHTML = "";
      } else {
        const allSkeletons = document.querySelectorAll(".skeleton-card");
        allSkeletons.forEach((skel) => skel.remove());
      }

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
  }

  fetchProducts(limit);

  viewMoreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    skip += 3;
    fetchProducts(3, true);
  });
});
