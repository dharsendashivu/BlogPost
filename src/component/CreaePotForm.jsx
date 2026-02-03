import React, { useEffect, useState, useContext } from "react"; // 🔥 useContext add karyu
import "../component/CreatePostForm.css";
import { toast, ToastContainer } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import Snowfall from "react-snowfall";
import Lottie from 'react-lottie-player';
import lottieJson from '../assets/Loader.json';
import ModeContext from "../context/ModeContext"; // 🔥 ModeContext import karyu

export default function CreatePostForm() {
  const ctx = useContext(ModeContext); // 🔥 Context access karyu
  const [CreatePostFormData, setCreatePostFormData] = useState({
    title: "",
    body: "",
    image: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const editPostId = location.state?.id || null;

  const handleChange = (field, value) => {
    setErrors((e) => ({ ...e, [field]: "" }));
    setCreatePostFormData({ ...CreatePostFormData, [field]: value });
  };

  useEffect(() => {
    if (!editPostId) return;
    const posts = JSON.parse(localStorage.getItem("postData")) || [];
    const postToEdit = posts.find((p) => p.id === editPostId);
    if (postToEdit) {
      setCreatePostFormData({
        title: postToEdit.title,
        body: postToEdit.body,
        image: postToEdit.image,
      });
    }
  }, [editPostId]);

  const handleImageChange = (file) => {
    if (!file) return;
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
      setErrors((e) => ({ ...e, image: "Only JPG, JPEG, PNG images are allowed" }));
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setCreatePostFormData({ ...CreatePostFormData, image: reader.result });
      setErrors((e) => ({ ...e, image: "" }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!CreatePostFormData.title.trim()) newErrors.title = "Title Is Required";
    if (!CreatePostFormData.body.trim()) newErrors.body = "Body Is Required";
    if (!CreatePostFormData.image) newErrors.image = "Image Is Required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    const existingPosts = JSON.parse(localStorage.getItem("postData")) || [];
    setTimeout(() => {
      if (editPostId) {
        const updatedPosts = existingPosts.map((p) =>
          p.id === editPostId ? { ...p, ...CreatePostFormData } : p
        );
        localStorage.setItem("postData", JSON.stringify(updatedPosts));
        toast.success("Post updated successfully 🎉");
        setLoading(false);
        navigate("/");
        return;
      }
      const updatedPost = [...existingPosts, { id: uuidv4(), ...CreatePostFormData }];
      localStorage.setItem("postData", JSON.stringify(updatedPost));
      toast.success("Post added successfully 🎉");
      setLoading(false);
      navigate("/");
    }, 1500);
  };

  return (
    // 🔥 Wrapper ma ctx.mode class add karyo
    <div className={`create-post-wrapper ${ctx.mode}`}>
      <Snowfall color={ctx.mode === "light" ? "#5a8af0" : "#ffffff"} snowflakeCount={100} />
      
      <div className="form-container">
        <h1>{editPostId ? "Let's Edit Post" : "Let's Create New Post"}</h1>

        {loading && (
          <div className="loader-overlay">
            <Lottie loop animationData={lottieJson} play style={{ width: 120 }} />
            <p style={{ color: "#5a8af0", fontWeight: "bold" }}>Processing...</p>
          </div>
        )}

        <div className={`main-post ${loading ? "blur" : ""}`}>
          <form className="sub" onSubmit={handleSubmit}>
            <div className="sub-post">
              <input
                type="text"
                placeholder="Enter Title"
                value={CreatePostFormData.title}
                onChange={(e) => handleChange("title", e.target.value)}
              />
              {errors.title && <span className="error">{errors.title}</span>}

              <textarea
                rows={5}
                placeholder="Enter Body"
                value={CreatePostFormData.body}
                onChange={(e) => handleChange("body", e.target.value)}
              />
              {errors.body && <span className="error">{errors.body}</span>}

              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                onChange={(e) => handleImageChange(e.target.files[0])}
              />
              {errors.image && <span className="error">{errors.image}</span>}

              {CreatePostFormData.image && (
                <center>
                  <img src={CreatePostFormData.image} alt="preview" className="preview-img" />
                </center>
              )}

              <div className="post-btn">
                <button type="button" className="cancel" onClick={() => navigate("/")}>
                  Cancel
                </button>
                <button type="submit" className="submit">
                  {editPostId ? "Update Post" : "Add Post"}
                </button>
              </div>
              <ToastContainer />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}