import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [commentText, setCommentText] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  async function fetchPost() {
    try {
      const response = await axios.get(`${API_URL}/api/posts/${id}`);  
      setPost(response.data);
    } catch (err) {
      setError("Post not found.");
    }
  }

  useEffect(() => {
    fetchPost();
  }, [id]);

  async function handleAddComment(e) {
  e.preventDefault();
  setActionError("");
  try {
    await axios.post(
      `${API_URL}/api/posts/${id}/comments`,
      { content: commentText },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setCommentText("");
    fetchPost();
  } catch (err) {
    setActionError("Failed to add comment. Please try again.");
  }
}

  async function handleDeletePost() {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    setActionError("");

    try {
      await axios.delete(`${API_URL}/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate("/");
    } catch (err) {
      setActionError("Failed to delete post. Please try again.");
    }
  }

  async function handleDeleteComment(commentId) {
    setActionError("");
    try {
      await axios.delete(`${API_URL}/api/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPost();
    } catch (err) {
      setActionError("Failed to delete comment. Please try again.");
    }
  }

  if (error) {
    return (
      <div className="container">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container">
        <p className="loading-text">Loading post...</p>
      </div>
    );  
  }

    

  const isOwner = user && user.id === post.authorId;

  return (
    <div className="container">
      {actionError && <p className="error-banner">{actionError}</p>}  
      
      <article className="post-detail">
        <h1 className="post-detail-title">{post.title}</h1>
        {post.imageUrl && (
          <img src={post.imageUrl} alt={post.title} className="post-detail-image"/>
        )}
        <p className="post-detail-meta">By {post.author.name}</p>
        <p className="post-detail-content">{post.content}</p>

        {isOwner && (
          <div className="post-detail-actions">
            <button onClick={() => navigate(`/edit-post/${post.id}`)} className="btn-secondary">Edit</button>
            <button onClick={handleDeletePost} className="btn-danger">Delete</button>
          </div>
        )}
      </article>

      <div className="comments-section">
        <h3 className="comments-title">Comments</h3>
        {post.comments.length === 0 && <p className="text-muted">No comments yet.</p>}

        {post.comments.map((comment) => (
          <div key={comment.id} className="comment">
            <div>
              <strong>{comment.user.name}</strong>
              <p>{comment.content}</p>
            </div>
            {user && user.id === comment.userId && (
              <button onClick={() => handleDeleteComment(comment.id)} className="comment-delete">
                Delete
              </button>
            )}
          </div>
        ))}

        {token ? (
          <form onSubmit={handleAddComment} className="comment-form">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">Comment</button>
          </form>
        ) : (
          <p className="text-muted">Log in to leave a comment.</p>
        )}
      </div>
    </div>
  );
}

export default PostDetail;