const API = "http://localhost:5000/posts";

// Load posts
async function loadPosts() {
    const res = await fetch(API);
    const data = await res.json();

    const div = document.getElementById("posts");
    div.innerHTML = "";

    data.forEach(p => {
        div.innerHTML += `
  <div class="post">
    <h3>${p.title}</h3>
    <p>${p.content}</p>
    <button onclick="deletePost('${p._id}')">🗑 Delete</button>
  </div>
`;
    });
}

// Add post
async function addPost() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content })
    });

    loadPosts();
}

// Delete post
async function deletePost(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    loadPosts();
}

loadPosts();