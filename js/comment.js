document.addEventListener("DOMContentLoaded", () => {
  const commentWrapper = document.querySelector(".comments-wrapper");
  const viewMoreBtn = document.querySelector(".btn");

  let limit = 6;
  let skip = 0;

  function renderSkeleton(count) {
    for (let i = 0; i < count; i++) {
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
  }

  function fetchComments(count, append = false) {
    if (!append) {
      commentWrapper.innerHTML = "";
    }

    renderSkeleton(count);

    fetcher(`comments?limit=${count}&skip=${skip}`, (err, data) => {
      if (err) {
        console.error("Fetch error:", err);
        return;
      }

      if (!append) {
        commentWrapper.innerHTML = "";
      } else {
        const allSkeletons = document.querySelectorAll(".skeleton-card");
        allSkeletons.forEach((skel) => skel.remove());
      }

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
  }

  fetchComments(limit);

  viewMoreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    skip += 3;
    fetchComments(3, true);
  });
});
