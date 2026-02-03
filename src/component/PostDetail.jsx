import React, { useEffect, useState } from "react";
import "./PostDetail.css";
import { Navbar } from "./Navbar";
import ConfiramationModal from "./ConfiramationModel";
import { useNavigate, useParams } from "react-router-dom";

const PostDetail = () => {

  const loggedInData = JSON.parse(localStorage.getItem("logInData"));
  const navigate = useNavigate();

  const postData = JSON.parse(localStorage.getItem("postData")) || [];
  const { postId } = useParams();

  const [currentPost, setCurrentPost] = useState({});
  const [showModal, setShowModal] = useState(false);

  // Fetch single post
  useEffect(() => {
    const filtered = postData.find(
      (item) => String(item.id) === String(postId)
    );

    if (filtered) {
      setCurrentPost(filtered);
    }
  }, [postId]);

  // Edit post
  const handleEdit = () => {
    navigate("/new-post", {
      state: { id: postId },
    });
  };

  // Show delete modal
  const showModalHandler = () => {
    setShowModal(true);
  };

  // Close modal
  const hideModalHandler = () => {
    setShowModal(false);
  };

  // Delete post
  const handleDelete = () => {
    const updatedPosts = postData.filter(
      (item) => String(item.id) !== String(postId)
    );

    localStorage.setItem("postData", JSON.stringify(updatedPosts));
    setShowModal(false);
    navigate("/");
  };

  return (
    <>
      <Navbar />

      <div className="post-container">
        <div className="post-card">
          <div className="post-content">

            <div className="post-card_image">
              <img
                src={currentPost.image || "/react-logo.png"}
                alt="preview"
              />
            </div>

            <div className="post-info">
              <h1>{currentPost.title}</h1>
              <p>{currentPost.body}</p>
            </div>

          </div>

          {/* Admin Buttons */}
          <div className="card-btn">
            {loggedInData?.role === "Admin" && (
              <>
                <button
                  className="btn-edt"
                  onClick={handleEdit}
                >
                  Edit
                </button>

                <button
                  className="btn-dlt"
                  onClick={showModalHandler}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>

        {/* Confirmation Modal */}
        {showModal && (
          <ConfiramationModal
            title="Delete?"
            desc="Are you sure you want to delete this post?"
            onClose={hideModalHandler}
            onConfirm={handleDelete}
            confirmBtnText="Delete"
          />
        )}
      </div>
    </>
  );
};

export default PostDetail;
