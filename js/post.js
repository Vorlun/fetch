document.addEventListener("DOMContentLoaded", () => {
  const postsWrapper = document.querySelector(".posts-wrapper");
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
      postsWrapper.appendChild(skeleton);
    }
  }

  function fetchPosts(count, append = false) {
    if (!append) {
      postsWrapper.innerHTML = "";
    }

    renderSkeleton(count);

    fetcher(`posts?limit=${count}&skip=${skip}`, (err, data) => {
      if (err) {
        console.error("Fetch error:", err);
        return;
      }

      if (!append) {
        postsWrapper.innerHTML = "";
      } else {
        const allSkeletons = document.querySelectorAll(".skeleton-card");
        allSkeletons.forEach((skel) => skel.remove());
      }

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
  }

  fetchPosts(limit);

  viewMoreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    skip += 3;
    fetchPosts(3, true);
  });
});
