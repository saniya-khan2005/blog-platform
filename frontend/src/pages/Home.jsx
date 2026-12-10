import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { API_URL } from "../config";

function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
         const response = await axios.get(`${API_URL}/api/posts`); 
        setPosts(response.data.posts);
      } catch (err) {
        setError("Failed to load posts.");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  return (
    <div>
      <div className="hero">
        <h1 className="hero-title">Stories worth sharing</h1>
        <p className="hero-subtitle">Discover thoughts, ideas, and stories from our community</p>
      </div>

      <div className="container">
        {error && <p className="error-text">{error}</p>}

        {loading ? (
          <p className="loading-text">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="empty-text">No posts yet. Be the first to share your story!</p>
        ) : (
          <div className="post-list">
            {posts.map((post) => (
             <Link to={`/posts/${post.id}`} key={post.id} className="post-card">
                {post.imageUrl && (
                  <img src={post.imageUrl} alt={post.title} className="post-card-image" />
                )}
                <div className="post-card-body">
                  <h2 className="post-card-title">{post.title}</h2>
                  <p className="post-card-meta">By {post.author.name}</p>
                  <p className="post-card-preview">{post.content.slice(0, 150)}...</p>
                </div>
              </Link>
            ))}
          </div>
        )}
        </div>
    </div>
  );
}
export default Home;