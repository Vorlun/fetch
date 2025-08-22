document.addEventListener("DOMContentLoaded", () => {
  const userWrapper = document.querySelector(".user-wrapper");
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
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
        </div>
      `;
      userWrapper.appendChild(skeleton);
    }
  }

  function fetchUsers(count, append = false) {
    if (!append) {
      userWrapper.innerHTML = "";
    }

    renderSkeleton(count);

    fetcher(`users?limit=${count}&skip=${skip}`, (err, data) => {
      if (err) {
        console.error("Fetch error:", err);
        return;
      }

      if (!append) {
        userWrapper.innerHTML = "";
      } else {
        const allSkeletons = userWrapper.querySelectorAll(".skeleton-card");
        allSkeletons.forEach((skel) => skel.remove());
      }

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
  }

  fetchUsers(limit);

  viewMoreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    skip += 3;
    fetchUsers(3, true);
  });
});
