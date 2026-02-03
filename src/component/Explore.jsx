import { useEffect, useState, useContext } from "react";
import "./Explore.css";
import { FaSearch } from "react-icons/fa";
import Card from "../component/Card";
import Pagination from "./Pagination";
import Snowfall from "react-snowfall";
import { toast } from "react-toastify";
import ConfirmationModal from "../component/ConfiramationModel";
import ModeContext from "../context/ModeContext";

export default function ExplorePost() {
  const ctx = useContext(ModeContext);
  const loginData = JSON.parse(localStorage.getItem("logInData"));
  const role = loginData?.role;
  const isAdmin = role === "Admin"; // Role Check

  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [createForm, setCreateForm] = useState({ title: "", body: "" });
  const [errors, setErrors] = useState({});
  const [postId, setPostId] = useState(null);
  const [currentpage, setcurrentpage] = useState(1);
  const [postsPerPage, setPostsPerPage] = useState(10);
  const [showModal, setShowModal] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://696b4bed624d7ddccaa0c052.mockapi.io/BlogPost");
      const data = await res.json();
      const reversed = [...data].reverse();
      setPosts(reversed);
      setFilteredPosts(reversed);
    } catch {
      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (field, value) => {
    setCreateForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!createForm.title.trim()) newErrors.title = "Title is required";
    if (!createForm.body.trim()) newErrors.body = "Body is required";
    setErrors(newErrors);

    if (Object.keys(newErrors).length !== 0) return;

    try {
      setLoading(true);
      const url = isEditing 
        ? `https://696b4bed624d7ddccaa0c052.mockapi.io/BlogPost/${postId}`
        : "https://696b4bed624d7ddccaa0c052.mockapi.io/BlogPost";
      
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: createForm.title,
          body: createForm.body,
          image: "https://picsum.photos/400/300",
        }),
      });

      const data = await response.json();

      if (isEditing) {
        const updated = posts.map((p) => (p.id === postId ? data : p));
        setPosts(updated);
        setFilteredPosts(updated);
        toast.success("Post updated successfully ✨");
      } else {
        setPosts((prev) => [data, ...prev]);
        setFilteredPosts((prev) => [data, ...prev]);
        toast.success("Post added successfully ✅");
      }

      handleCloseForm();
    } catch {
      toast.error("Process failed");
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    try {
      await fetch(`https://696b4bed624d7ddccaa0c052.mockapi.io/BlogPost/${postId}`, { method: "DELETE" });
      const updated = posts.filter((p) => p.id !== postId);
      setPosts(updated);
      setFilteredPosts(updated);
      toast.success("Post deleted 🗑️");
    } catch {
      toast.error("Delete failed");
    } finally {
      setShowModal(false);
    }
  };

  const handleEdit = (item) => {
    setPostId(item.id);
    setCreateForm({ title: item.title, body: item.body });
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setCreateForm({ title: "", body: "" });
    setPostId(null);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setcurrentpage(1);
    const filtered = posts.filter(
      (p) => p.title.toLowerCase().includes(value.toLowerCase()) || p.body.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredPosts(filtered);
  };

  const startIndex = (currentpage - 1) * postsPerPage;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  if (loading && posts.length === 0) return <p style={{ textAlign: "center", padding: "50px" }}>Loading...</p>;

  return (
    <div className={`explore-wrapper ${ctx.mode}`}>
      <Snowfall snowflakeCount={120} />

      <div className="explore-posts">
        <h1>{isAdmin ? "Admin Explore Posts" : "Explore Posts"}</h1>
        
        <div className="header-actions">
          {/* 🔥 MODIFIED: Create button khali Admin ne j dekhase */}
          {isAdmin && !showForm && (
            <button className="toggle-form-btn" onClick={() => setShowForm(true)}>
              Create Post
            </button>
          )}

          <div style={{ position: "relative" }}>
            <input className="input-box" placeholder="Search" value={search} onChange={handleSearch} />
            <FaSearch className="search-icon" />
          </div>
        </div>
      </div>

      {/* 🔥 MODIFIED: Form khali Admin ne j dekhase (isAdmin add karyu) */}
      {isAdmin && showForm && (
        <div className="mainfrom">
          <div className="form-card">
            <h2 style={{marginBottom: '20px', textAlign: 'center'}}>
                {isEditing ? "Edit Form 📝" : "Create New Form "}
            </h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Enter Title"
                value={createForm.title}
                onChange={(e) => handleChange("title", e.target.value)}
              />
              {errors.title && <p className="error">{errors.title}</p>}
              
              <textarea
                placeholder="Enter Body"
                rows="4"
                value={createForm.body}
                style={{padding: '12px', borderRadius: '8px', border: '1px solid #ccc'}}
                onChange={(e) => handleChange("body", e.target.value)}
              />
              {errors.body && <p className="error">{errors.body}</p>}
              
              <div className="form-buttons">
                <button type="submit" className="submit">{isEditing ? "Update" : "Submit"}</button>
                <button type="button" className="cancel" onClick={handleCloseForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card-container">
        {visiblePosts.length > 0 ? (
          visiblePosts.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              desc={item.body}
              image={item.image}
              onDelete={isAdmin ? () => { setPostId(item.id); setShowModal(true); } : undefined}
              onEdit={isAdmin ? () => handleEdit(item) : undefined}
              showActions={isAdmin}
            />
          ))
        ) : (
          <h2 className="no-data">🤥 No Data Found</h2>
        )}
      </div>

      {filteredPosts.length > postsPerPage && (
          <Pagination
            currentpage={currentpage}
            totalPages={totalPages}
            onprev={() => setcurrentpage((p) => p - 1)}
            onnext={() => setcurrentpage((p) => p + 1)}
            postsPerPage={postsPerPage}
            onPostsPerPageChange={(v) => {
              setPostsPerPage(v);
              setcurrentpage(1);
            }}
          />
      )}

      {showModal && (
        <ConfirmationModal
          title="Delete Post?"
          desc="Are you sure you want to delete this post?"
          confirmBtnText="Delete"
          onConfirm={confirmDelete}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}