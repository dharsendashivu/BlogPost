import { NavLink, useNavigate } from "react-router-dom";
import { MdDarkMode } from "react-icons/md";
import "./Navbar.css";
import { useContext, useState } from "react";
import ConfiramationModal from "./ConfiramationModel";
import EditProfile from "./EditProfile";
import { ToastContainer, toast } from "react-toastify";
import ModeContext from "../context/ModeContext";

export function Navbar(props) {
  const navigate = useNavigate();

  const loggedInData =
    JSON.parse(localStorage.getItem("logInData")) || {};

  const ctx = useContext(ModeContext);
  console.log(ctx, "Content value");

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  const showLogoutHandler = () => {
    setShowLogoutModal(true);
  };

  const hideLogoutHandler = () => {
    setShowLogoutModal(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("logInData");
    setShowLogoutModal(false);

    toast.success("LogOut successfully");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  const userInitial = loggedInData?.role
    ? loggedInData.role.charAt(0).toUpperCase()
    : "?";

  return (
    <>
      <nav className={`nav ${ctx.mode == "dark" ? "nav-dark" : "nav-light"}`}>
        <h2>BlogPost</h2>

        <ul>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              Home
            </NavLink>
          </li>

          {loggedInData?.role === "Admin" && (
            <li>
              <NavLink
                to="/new-post"
                className={({ isActive }) =>
                  isActive ? "active-link" : ""
                }
              >
                New Post
              </NavLink>
            </li>
          )}

          <li>
            <NavLink
              to="/explore"
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              ExplorePage
            </NavLink>
          </li>

          <li>
            <span onClick={showLogoutHandler}>Logout</span>
          </li>
        </ul>
       
        <span onClick={ctx.toggleMode}>{ctx.mode == "dark" ? "☀️light" : "🌙Dark"} 
            {/* 👉 Edit Profile Button */}
              <button 
               className="abc"onClick={() => setShowEditProfile(true)}> 
               {userInitial}</button>
         {props.icon}  
        </span>
        {/* <MdDarkMode /> Dark</span>*/}
       
      </nav>

      <ToastContainer />

      {/* 👉 Logout Confirmation Modal */}
      {showLogoutModal && (
        <ConfiramationModal
          title="LogOut?"
          desc="You are about to log out, are you sure?"
          onClose={hideLogoutHandler}
          onConfirm={handleLogout}
          confirmBtnText="LogOut"
        />
      )}

      {/* 👉 Edit Profile */}
      {showEditProfile && (
        <EditProfile
          onClose={() => setShowEditProfile(false)}
          userId={loggedInData.id}
        />
      )}
    </>
  );
}