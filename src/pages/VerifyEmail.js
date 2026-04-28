import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState("Verifying your email...");
  const [status, setStatus] = useState("pending");
  const navigate = useNavigate();
  const code = searchParams.get("code");

  useEffect(() => {
    if (code) {
      api.get(`auth/verify?code=${code}`)
        .then((res) => {
          setMessage("Email verified successfully! You can now login.");
          setStatus("success");
          setTimeout(() => navigate("/login"), 3000);
        })
        .catch((err) => {
          setMessage("Verification failed. Invalid or expired code.");
          setStatus("error");
        });
    } else {
      setMessage("Invalid verification link.");
      setStatus("error");
    }
  }, [code, navigate]);

  return (
    <div className="auth-container" style={{ textAlign: "center" }}>
      <h2>Email Verification</h2>
      <p style={{ color: status === "success" ? "green" : status === "error" ? "red" : "inherit" }}>
        {message}
      </p>
      {status === "success" && <p>Redirecting to login...</p>}
      {status === "error" && <button onClick={() => navigate("/login")} className="auth-btn" style={{ marginTop: "1rem" }}>Go to Login</button>}
    </div>
  );
};

export default VerifyEmail;
