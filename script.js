(function () {
  const cw1 = document.getElementById("cw1");

  cw1.addEventListener("click", function () {
    Promise.all([
      fetch("https://my-json-server.typicode.com/Rabarbara2/jason/posts").then(
        (r) => r.json()
      ),
      fetch(
        "https://my-json-server.typicode.com/Rabarbara2/jason/comments"
      ).then((r) => r.json()),
    ])
      .then(([posts, comments]) => {
        posts.forEach((post) => {
          answer.innerHTML += `<h2>${post.title}</h2>`;

          const postComments = comments.filter((c) => c.postId === post.id);

          postComments.forEach((comment) => {
            answer.innerHTML += `<p> ${comment.body}</p>`;
          });
          answer.innerHTML += `<hr>`;
        });
      })
      .catch((error) => console.error("Błąd:", error));
  });
})();
