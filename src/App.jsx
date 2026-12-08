import { useState } from "react";

function App() {
  const currentUser = "Odun";
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Daniel",
      content: "Welcome to our mini Twitter clone!",
      likes: 2,
    },
  ]);

  // 1. Create a new post
  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postText.trim()) return;

    const newPost = {
      id: Date.now(),
      author: currentUser,
      content: postText,
      likes: 0,
    };

    setPosts([newPost, ...posts]);
    setPostText("");
  };

  // 2. Like a post (updates a single item inside the array)
  const handleLikePost = (idToLike) => {
    const updatedPosts = posts.map((post) =>
      post.id === idToLike ? { ...post, likes: post.likes + 1 } : post,
    );
    setPosts(updatedPosts);
  };

  // 3. Delete a post
  const handleDeletePost = (idToDelete) => {
    const updatedPosts = posts.filter((post) => post.id !== idToDelete);
    setPosts(updatedPosts);
  };

  return (
    <div
      style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "500px" }}
    >
      <h1>Mini Twitter Feed</h1>
      <p>
        Logged in as: <strong>@{currentUser}</strong>
      </p>

      {/* Create Post Form */}
      <form onSubmit={handleCreatePost} style={{ marginBottom: "20px" }}>
        <textarea
          rows="3"
          placeholder="What's happening?"
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>
          Post
        </button>
      </form>

      {/* Display All Posts */}
      {posts.length === 0 ? (
        <p>No posts yet. Be the first to post!</p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p style={{ margin: "0 0 8px 0" }}>
              <strong>@{post.author}</strong>
            </p>
            <p style={{ margin: "0 0 10px 0" }}>{post.content}</p>

            {/* Event Handling: Like Button */}
            <button onClick={() => handleLikePost(post.id)}>
              ❤️ Like ({post.likes})
            </button>

            {/* Conditional Rendering: Only show Delete if it's your own post */}
            {post.author === currentUser && (
              <button
                onClick={() => handleDeletePost(post.id)}
                style={{ marginLeft: "10px", color: "red" }}
              >
                🗑️ Delete
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default App;
