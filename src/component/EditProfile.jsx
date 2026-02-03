import { useState } from "react";
import "./EditProfile.css";
import { toast } from "react-toastify";

const EditProfile = ({ onClose }) => {
  const storedData = JSON.parse(localStorage.getItem("logInData")) || {};
  const userId = storedData.id;


  const [fullName, setFullName] = useState(storedData.name || "");
  const [mobileNo, setMobileNo] = useState(storedData.mobileNo || "");
  const [role, setRole] = useState(storedData.role || "");
  const [otp, setOtp] = useState(storedData.otp || "");
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
  
    if (!userId) {
      toast.error("User ID missing");
      return;
    }
  
    try {
      setLoading(true);
  
      const response = await fetch(
        `https://696b4bed624d7ddccaa0c052.mockapi.io/User/${userId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: fullName,
            mobileNumber: mobileNo,
            role,
            otp
          })
        }
      );
  
      const data = await response.json();
      console.log("UPDATED:", data);
  
      localStorage.setItem("logInData", JSON.stringify(data));
  
      toast.success("Profile Updated Successfully!");
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Update Failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="modal-overlay">
      <form className="modal-box" onSubmit={handleSave}>
        <h3>Edit Profile</h3>

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Mobile Number"
          value={mobileNo}
          maxLength={10}
          onChange={(e) => setMobileNo(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">Select Role</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
        </select>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <div className="modal-btns">
          <button className="btn-save" type="submit">
            Save
          </button>
          <button className="btn-cancel" type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;