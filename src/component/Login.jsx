

import React, { useState } from "react";
import "./Login.css";
import loginImage from "../assets/login1.jpg";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import ConfiramationModal from "../component/ConfiramationModel"; 

const Login = (props) => {
    const [mobileNo, setMobileNo] = useState("");
    const [mobileNoValidation, setMobileNoValidation] = useState("");
    const [role, setRole] = useState("");
    const [roleValidation, setRoleValidation] = useState("");
    const [otp, setOtp] = useState("");
    const [otpValidation, setOtpValidation] = useState("");
    const [generateOtp, setGenerateOtp] = useState("");
    
    
    const [showLoginModal, setShowLoginModal] = useState(false);
    
    const navigate = useNavigate();

    const handleGenerateOtp = (e) => {
        e.preventDefault();
        const random = Math.floor(1000 + Math.random() * 9000);
        setGenerateOtp(random.toString());
        setOtp(random.toString());
        alert("One Time Password:" + random);
    }

    
    const handleSubmit = (event) => {
        event.preventDefault();
        let isValid = true;

        if (!mobileNo) {
            setMobileNoValidation("*Mobile number is required");
            isValid = false;
        }
        if (!role) {
            setRoleValidation("*Role is required");
            isValid = false;
        }
        if (!otp) {
            setOtpValidation("*OTP is required");
            isValid = false;
        } else if (otp !== generateOtp) {
            setOtpValidation("Invalid Otp");
            toast.warning("Invalid Otp");
            isValid = false;
        }

        if (isValid) {
            
            setShowLoginModal(true);
        } else {
            toast.error("Please fill all required fields");
        }
    };

    
    const handleFinalLogin = async (event) => {
        const formData = { mobileNo, role, otp };
    
        try {
            const url = 'https://696b4bed624d7ddccaa0c052.mockapi.io/User';
    
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
    
            if (!response.ok) {
                toast.error("Invalid Request");
                return;
            }
    
            const data = await response.json();
            console.log("form submitted", data);
    
            toast.success("Login Successfully");
    
            setTimeout(() => {
                localStorage.setItem("logInData", JSON.stringify(data));
                navigate("/");
            }, 2000);
    
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };
    

    return (
        <div className="login-container">
            <div className="login-left">
                <img src={loginImage} alt="Login" />
            </div>
            <div className="login-right">
                <h2>Hello Again,</h2>
                <p className="subtitle">Welcome back, let's get started😀!</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Enter MobileNo"
                        className="input-field"
                        maxLength={10}
                        value={mobileNo}
                        onChange={(e) => {setMobileNo(e.target.value); setMobileNoValidation("")}}
                    />
                    {mobileNoValidation && <p className="error">{mobileNoValidation}</p>}

                    <select
                        className="input-field"
                        value={role}
                        onChange={(e) => {setRole(e.target.value); setRoleValidation("")}}
                    >
                        <option value="">Select a Role</option>
                        <option value="Admin">Admin</option>
                        <option value="User">User</option>
                    </select>
                    {roleValidation && <p className="error">{roleValidation}</p>}

                    <button type="button" className="btn primary" onClick={handleGenerateOtp}>
                        Generate Otp
                    </button>

                    <input
                        type="text"
                        placeholder="Enter Otp"
                        className="input-field"
                        value={otp}
                        onChange={(e) => {setOtp(e.target.value); setOtpValidation("")}}
                        maxLength={4}
                    />
                    {otpValidation && <p className="error">{otpValidation}</p>}

                    <button type="submit" className="btn secondary">
                        Login
                    </button>

                    <ToastContainer />
                </form>
            </div>

            {/* login */}
            {showLoginModal && (
                <ConfiramationModal
                    title="Confirm Login?"
                    desc="Are you sure you want to Login your account?"
                    confirmBtnText="Login "
                    onConfirm={handleFinalLogin} 
                    onClose={() => setShowLoginModal(false)}
                />
            )}
        </div>
    );
};

export default Login;