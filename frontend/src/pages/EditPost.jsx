import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";

function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [ error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        async function fetchPost() {
            try {
                 const response = await axios.get(`${API_URL}/api/posts/${id}`);
                setTitle(response.data.title);
                setContent(response.data.content);
                setImageUrl(response.data.imageUrl || "");
            } catch (err) {
                setError("Failed to load post.");

            } finally {
                setLoading(false);
            }
        }

        fetchPost();
    }, [id]);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
            await axios.put(
                `${API_URL}/api/posts/${id}`,
                { title, content, imageUrl },
                { headers: { Authorization: `Bearer ${token}`}}
            );

            navigate(`/posts/${id}`);
        } catch (err) {
            if (err.response) {
                setError(err.response.data.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        }
    }

   if (loading) {
  return (
    <div className="container">
      <p className="loading-text">Loading post...</p>
    </div>
  );
}

    return (
        <div className="container">
            <div className="form-card">
                <h2 className="page-title">Edit Post</h2>
                <form onSubmit={handleSubmit} className="post-form">
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Write your post..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows="10"
                        required
                    />

                    <input
                        type="text"
                        placeholder="Image URL (optional)"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                    />

                    <button type="submit" className="btn-primary">Save Changes</button>
                </form>
                {error && <p className="error-text">{error}</p>}
            </div>
        </div>
    );
}

export default EditPost;