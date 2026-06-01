import React, { useState } from "react";
import LoginCard from "../components/login-card";

// API Endpoint Placeholders - Replace these URLs with your actual backend endpoints when ready
const API_LOGIN_ENDPOINT = "https://api.example.com/login";
const API_FORGOT_PASSWORD_ENDPOINT = "https://api.example.com/forgot-password";
const API_CREATE_USER_ENDPOINT = "https://api.example.com/register";

export const Login: React.FC = () => {
    const [authDetails, setAuthDetails] = useState<{ username: string; success: boolean } | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    // Success feedback states
    const [forgotSuccessMsg, setForgotSuccessMsg] = useState("");
    const [createUserSuccessMsg, setCreateUserSuccessMsg] = useState("");

    const handleLoginSubmit = async (username: string, passcode: string) => {
        setIsLoading(true);
        setApiError("");
        setForgotSuccessMsg("");
        setCreateUserSuccessMsg("");

        try {
            console.log("Broadcasting login credentials to:", API_LOGIN_ENDPOINT);

            const response = await fetch(API_LOGIN_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: username,
                    password: passcode,
                }),
            });

            if (!response.ok) {
                throw new Error(`Server responded with status code ${response.status}`);
            }

            const data = await response.json();
            console.log("Authentication handshake successful:", data);

            setAuthDetails({ username, success: true });
        } catch (err: any) {
            console.error("API authentication failed:", err);
            setApiError("Failed to connect to gateway server. Verify your credentials.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleForgotPasswordSubmit = async (email: string) => {
        setIsLoading(true);
        setApiError("");
        setForgotSuccessMsg("");
        setCreateUserSuccessMsg("");

        try {
            console.log("Broadcasting forgot-password recovery request to Mailpit via:", API_FORGOT_PASSWORD_ENDPOINT);

            const response = await fetch(API_FORGOT_PASSWORD_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email,
                }),
            });

            if (!response.ok) {
                throw new Error(`Server responded with status code ${response.status}`);
            }

            console.log("Forgot password recovery handshake dispatched successfully.");
            setForgotSuccessMsg("Reset handshake dispatched successfully. Check your Mailpit inbox at localhost:8025!");
        } catch (err: any) {
            console.error("Forgot password request failed:", err);
            setApiError("Failed to dispatch reset handshake. Verify server status.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateUserSubmit = async (username: string, email: string, passcode: string) => {
        setIsLoading(true);
        setApiError("");
        setForgotSuccessMsg("");
        setCreateUserSuccessMsg("");

        try {
            console.log("Broadcasting create-user registry request to:", API_CREATE_USER_ENDPOINT);

            const response = await fetch(API_CREATE_USER_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: passcode,
                }),
            });

            if (!response.ok) {
                throw new Error(`Server responded with status code ${response.status}`);
            }

            console.log("Operator node successfully registered.");
            setCreateUserSuccessMsg(`Operator "${username}" registered successfully! You may now authenticate.`);
        } catch (err: any) {
            console.error("User creation failed:", err);
            setApiError("Failed to register node profile. Username/Email might be taken.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setAuthDetails(null);
        setApiError("");
        setForgotSuccessMsg("");
        setCreateUserSuccessMsg("");
    };

    return (
        <>
            <style>{`
        /* Page-Level Background & Animation Embedded CSS */
        .login-page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #030712;
          position: relative;
          overflow: hidden;
          padding: 1.5rem;
        }

        /* Tech Grid Overlay */
        .tech-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(99, 102, 241, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.05) 1px, transparent 1px);
          background-size: 40px 40px;
          background-position: center center;
          pointer-events: none;
          z-index: 1;
        }

        /* Ambient Glowing Orbs */
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.45;
          pointer-events: none;
          z-index: 0;
          animation: floatOrb 25s infinite alternate ease-in-out;
        }

        .orb-cyan {
          width: 450px;
          height: 450px;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.6) 0%, rgba(6, 182, 212, 0) 70%);
          top: -10%;
          left: 10%;
          animation-delay: 0s;
        }

        .orb-indigo {
          width: 550px;
          height: 550px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.5) 0%, rgba(99, 102, 241, 0) 70%);
          bottom: -15%;
          right: 5%;
          animation-delay: -5s;
        }

        .orb-purple {
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(168, 85, 247, 0) 70%);
          top: 40%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: floatOrbMedium 18s infinite alternate ease-in-out;
          animation-delay: -2s;
        }

        @keyframes floatOrb {
          0% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(60px, -40px) scale(1.1);
          }
          100% {
            transform: translate(-40px, 50px) scale(0.95);
          }
        }

        @keyframes floatOrbMedium {
          0% {
            transform: translate(-50%, -50%) translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-50%, -50%) translate(-50px, 40px) scale(1.15);
          }
          100% {
            transform: translate(-50%, -50%) translate(40px, -60px) scale(0.9);
          }
        }

        .content-wrapper {
          position: relative;
          z-index: 10;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        /* Success Panel Styles */
        .success-panel {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.25);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4),
                      0 0 40px rgba(16, 185, 129, 0.15);
          border-radius: 24px;
          padding: 3rem 2rem;
          width: 100%;
          max-width: 460px;
          text-align: center;
          animation: panelIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes panelIn {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .success-icon {
          width: 72px;
          height: 72px;
          background: rgba(16, 185, 129, 0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: #10b981;
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
          border: 1px solid rgba(16, 185, 129, 0.3);
          animation: pulseIcon 2s infinite;
        }

        @keyframes pulseIcon {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }

        .success-panel h3 {
          font-size: 1.75rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.75rem;
          letter-spacing: -0.01em;
        }

        .success-panel p {
          color: #a7f3d0;
          font-size: 0.95rem;
          line-height: 1.5;
          margin-bottom: 2rem;
        }

        .console-box {
          background: #090d16;
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          padding: 1rem;
          text-align: left;
          font-family: monospace;
          font-size: 0.825rem;
          color: #34d399;
          margin-bottom: 2rem;
          max-height: 120px;
          overflow-y: auto;
          box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.8);
        }

        .console-line {
          margin-bottom: 0.25rem;
          opacity: 0.9;
        }

        .console-line span {
          color: #60a5fa;
        }

        .action-btn {
          background: rgba(255, 255, 255, 0.08);
          color: #f8fafc;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 12px;
          padding: 0.875rem 2rem;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .action-btn:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }

        .action-btn:active {
          transform: translateY(0);
        }
      `}</style>

            <main className="login-page">
                {/* Decorative Grid and Ambient Glows */}
                <div className="tech-grid"></div>
                <div className="orb orb-cyan"></div>
                <div className="orb orb-indigo"></div>
                <div className="orb orb-purple"></div>

                {/* Dynamic Card & Terminal Area */}
                <div className="content-wrapper">
                    {authDetails?.success ? (
                        <div className="success-panel">
                            <div className="success-icon">
                                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                </svg>
                            </div>
                            <h3>Gateway Handshake Successful</h3>
                            <p>Active DevOps terminal session established for node root-cluster-alpha.</p>

                            <div className="console-box">
                                <div className="console-line"><span>$</span> init session --target alpha-node</div>
                                <div className="console-line"><span>$</span> status: connected as key "{authDetails.username}"</div>
                                <div className="console-line"><span>$</span> loading configuration templates...</div>
                                <div className="console-line" style={{ color: '#60a5fa' }}>SYSTEM ONLINE. WELCOME BACK.</div>
                            </div>

                            <button className="action-btn" onClick={handleReset}>
                                Terminate Session
                            </button>
                        </div>
                    ) : (
                        <LoginCard
                            title="DevOps Gateway"
                            subtitle="Secure Pipeline Access"
                            usernamePlaceholder="Enter credentials (e.g., admin)"
                            passwordPlaceholder="Enter secret cluster key"
                            buttonText="Authenticate Identity"
                            onSubmit={handleLoginSubmit}
                            onForgotPasswordSubmit={handleForgotPasswordSubmit}
                            onCreateUserSubmit={handleCreateUserSubmit}
                            isLoading={isLoading}
                            apiError={apiError}
                            forgotSuccessMsg={forgotSuccessMsg}
                            createUserSuccessMsg={createUserSuccessMsg}
                        />
                    )}
                </div>
            </main>
        </>
    );
};

export default Login;
