import Card from "../component/Card";
import { useState, useEffect, useContext } from "react";
import ConfiramationModal from "../component/ConfiramationModel";
import { useNavigate } from "react-router-dom";
import scrollUpImage from "../assets/updown.jpg";
import ModeContext from "../context/ModeContext";

export function Home() {
  const [postData, setPostData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const navigate = useNavigate();
  const ctx = useContext(ModeContext);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("postData")) || [];
    setPostData(data);
  }, []);

  const openDeleteModal = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
  };

  const confirmDelete = () => {
    const updatedPosts = postData.filter((_, i) => i !== selectedIndex);
    setPostData(updatedPosts);
    localStorage.setItem("postData", JSON.stringify(updatedPosts));
    setShowModal(false);
  };

  const clickHandler = (id) => {
    navigate(`/posts/${id}`);
  };

  const handleEdit = (id) => {
    navigate("/new-post", { state: { id } });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    /* ✅ SINGLE MAIN DIV – NO EXTRA SPACE */
    <div className={`home-page ${ctx.mode}`}>
      
      {/* ✅ margin removed */}
      <h1 className="home-title">
        Home Page 🏡
      </h1>

      {postData.length === 0 ? (
        <div className="no-data">
          😕 No Data Found
        </div>
      ) : (
        <div className="container">
          {postData.map((item, index) => (
            <Card
              key={index}
              title={item.title}
              desc={item.body}
              image={item.image}
              onDelete={() => openDeleteModal(index)}
              onRedirect={() => clickHandler(item.id)}
              onEdit={() => handleEdit(item.id)}
            />
          ))}
        </div>
      )}

      {showModal && (
        <ConfiramationModal
          title="Delete?"
          desc="Are you sure you want to delete this post?"
          confirmBtnText="Delete"
          onConfirm={confirmDelete}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* ⬆ Scroll Button */}
      <button className="scroll-btn" onClick={scrollToTop}>
        <img src={scrollUpImage} alt="Scroll Up" />
      </button>
    </div>
  );
}
