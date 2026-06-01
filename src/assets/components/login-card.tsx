import React, { useState } from "react";

export interface LoginCardProps {
  title?: string;
  subtitle?: string;
  usernamePlaceholder: string;
  passwordPlaceholder: string;
  buttonText?: string;
  onSubmit: (username: string, password: string) => void;
  onForgotPasswordSubmit: (email: string) => void;
  onCreateUserSubmit: (username: string, email: string, passcode: string) => void;
  isLoading?: boolean;
  apiError?: string;
  forgotSuccessMsg?: string;
  createUserSuccessMsg?: string;
}

export const LoginCard: React.FC<LoginCardProps> = ({
  title = "DevOps Dashboard",
  subtitle = "Secure Gateway Authentication",
  usernamePlaceholder,
  passwordPlaceholder,
  buttonText = "Authenticate",
  onSubmit,
  onForgotPasswordSubmit,
  onCreateUserSubmit,
  isLoading = false,
  apiError = "",
  forgotSuccessMsg = "",
  createUserSuccessMsg = "",
}) => {
  const [view, setView] = useState<"login" | "forgot" | "create">("login");
  
  // Login Form States
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginErrors, setLoginErrors] = useState<{ username?: string; password?: string }>({});

  // Forgot Password States
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotErrors, setForgotErrors] = useState<{ email?: string }>({});

  // Create User States
  const [createUsername, setCreateUsername] = useState("");
  const [createEmail, setCreateEmail] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [createErrors, setCreateErrors] = useState<{ username?: string; email?: string; password?: string }>({});

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { username?: string; password?: string } = {};
    if (!username.trim()) {
      newErrors.username = "Username/Access Key is required";
    }
    if (!password.trim()) {
      newErrors.password = "Security Credential is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setLoginErrors(newErrors);
      return;
    }

    setLoginErrors({});
    onSubmit(username, password);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string } = {};
    if (!forgotEmail.trim()) {
      newErrors.email = "Identity Email is required";
    } else if (!/\S+@\S+\.\S+/.test(forgotEmail)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (Object.keys(newErrors).length > 0) {
      setForgotErrors(newErrors);
      return;
    }

    setForgotErrors({});
    onForgotPasswordSubmit(forgotEmail);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { username?: string; email?: string; password?: string } = {};
    if (!createUsername.trim()) {
      newErrors.username = "Access Username is required";
    }
    if (!createEmail.trim()) {
      newErrors.email = "Identity Email is required";
    } else if (!/\S+@\S+\.\S+/.test(createEmail)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!createPassword.trim()) {
      newErrors.password = "Security Passcode is required";
    } else if (createPassword.length < 6) {
      newErrors.password = "Passcode must be at least 6 characters";
    }

    if (Object.keys(newErrors).length > 0) {
      setCreateErrors(newErrors);
      return;
    }

    setCreateErrors({});
    onCreateUserSubmit(createUsername, createEmail, createPassword);
  };

  const switchView = (newView: "login" | "forgot" | "create") => {
    setView(newView);
    setLoginErrors({});
    setForgotErrors({});
    setCreateErrors({});
  };

  return (
    <>
      <style>{`
        /* Login Card Embedded Styles */
        .card-container {
          background: rgba(17, 24, 39, 0.65);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          padding: 3rem 2.5rem;
          width: 100%;
          max-width: 460px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4),
                      0 0 40px rgba(99, 102, 241, 0.1),
                      inset 0 1px 0 rgba(255, 255, 255, 0.1);
          transform: translateY(0);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          animation: cardAppear 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          position: relative;
          overflow: hidden;
        }

        .card-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: -50%;
          width: 200%;
          height: 100%;
          background: linear-gradient(
            to right,
            transparent,
            rgba(255, 255, 255, 0.03),
            transparent
          );
          transform: skewX(-15deg);
          transition: 0.75s;
          pointer-events: none;
        }

        .card-container:hover::before {
          left: 120%;
        }

        .card-container:hover {
          transform: translateY(-6px);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5),
                      0 0 50px rgba(99, 102, 241, 0.15),
                      0 0 2px rgba(6, 182, 212, 0.4);
          border-color: rgba(6, 182, 212, 0.25);
        }

        @keyframes cardAppear {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .card-header {
          text-align: center;
          margin-bottom: 2.2rem;
        }

        .card-header h2 {
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: -0.025em;
          background: linear-gradient(135deg, #ffffff 30%, #a5b4fc 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
        }

        .card-header p {
          color: #9ca3af;
          font-size: 0.925rem;
          font-weight: 400;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .form-group {
          margin-bottom: 1.25rem;
          position: relative;
        }

        .form-label {
          display: block;
          font-size: 0.85rem;
          font-weight: 500;
          color: #cbd5e1;
          margin-bottom: 0.5rem;
          letter-spacing: 0.025em;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          color: #64748b;
          transition: color 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        .card-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 0.875rem 1rem 0.875rem 2.75rem;
          font-size: 0.95rem;
          color: #f8fafc;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          outline: none;
          font-family: inherit;
        }

        .card-input:focus {
          border-color: #6366f1;
          background: rgba(15, 23, 42, 0.8);
          box-shadow: 0 0 0 1px #6366f1, 0 0 20px rgba(99, 102, 241, 0.25);
        }

        .card-input:focus + .input-icon {
          color: #818cf8;
        }

        .card-input.error-border {
          border-color: #ef4444;
          box-shadow: 0 0 0 1px #ef4444, 0 0 15px rgba(239, 68, 68, 0.15);
        }

        .input-toggle-pwd {
          position: absolute;
          right: 1rem;
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          transition: color 0.2s;
        }

        .input-toggle-pwd:hover {
          color: #cbd5e1;
        }

        .error-message {
          color: #f87171;
          font-size: 0.775rem;
          margin-top: 0.35rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          animation: slideDown 0.2s ease-out;
        }

        .api-error-container {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #f87171;
          font-size: 0.85rem;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          animation: slideDown 0.2s ease-out;
        }

        .success-banner {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #34d399;
          font-size: 0.875rem;
          padding: 0.85rem 1rem;
          border-radius: 10px;
          margin-bottom: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          animation: slideDown 0.2s ease-out;
          line-height: 1.4;
        }

        .success-banner-title {
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          color: #ffffff;
          border: none;
          border-radius: 12px;
          padding: 0.95rem;
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: 0.025em;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .submit-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%);
          box-shadow: 0 6px 20px rgba(79, 70, 229, 0.45), 0 0 15px rgba(6, 182, 212, 0.2);
          transform: translateY(-2px);
        }

        .submit-btn:active:not(:disabled) {
          transform: translateY(1px);
        }

        .submit-btn:disabled {
          background: #334155;
          color: #94a3b8;
          box-shadow: none;
          cursor: not-allowed;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .status-container {
          margin-top: 1.5rem;
          background: rgba(6, 182, 212, 0.08);
          border: 1px dashed rgba(6, 182, 212, 0.3);
          padding: 0.75rem 1rem;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          animation: pulseBorder 2s infinite alternate;
        }

        .spinner-cyan {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(6, 182, 212, 0.2);
          border-top-color: #06b6d4;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .status-text {
          font-size: 0.825rem;
          color: #22d3ee;
          font-family: monospace;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes pulseBorder {
          from { border-color: rgba(6, 182, 212, 0.2); }
          to { border-color: rgba(6, 182, 212, 0.6); }
        }

        /* Footer Link Actions */
        .card-footer-links {
          margin-top: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.85rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 1.25rem;
          gap: 0.5rem;
        }

        .card-link {
          color: #94a3b8;
          background: none;
          border: none;
          cursor: pointer;
          font-weight: 500;
          font-family: inherit;
          transition: all 0.2s ease;
          padding: 0.25rem 0.5rem;
          border-radius: 6px;
        }

        .card-link:hover {
          color: #a5b4fc;
          background: rgba(99, 102, 241, 0.08);
        }

        .card-link-cyan {
          color: #22d3ee;
        }

        .card-link-cyan:hover {
          color: #67e8f9;
          background: rgba(6, 182, 212, 0.08);
        }

        .card-footer-single {
          justify-content: center;
        }
      `}</style>

      <div className="card-container">
        {/* VIEW: LOGIN FORM */}
        {view === "login" && (
          <>
            <div className="card-header">
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>

            {apiError && (
              <div className="api-error-container">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <span>{apiError}</span>
              </div>
            )}

            {createUserSuccessMsg && (
              <div className="success-banner">
                <span className="success-banner-title">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  Registry Updated
                </span>
                <span>{createUserSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Identity Access Key</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className={`card-input ${loginErrors.username ? "error-border" : ""}`}
                    placeholder={usernamePlaceholder}
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (loginErrors.username) setLoginErrors((prev) => ({ ...prev, username: undefined }));
                    }}
                    disabled={isLoading}
                    autoComplete="username"
                  />
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                </div>
                {loginErrors.username && (
                  <div className="error-message">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {loginErrors.username}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Security Passcode</label>
                <div className="input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`card-input ${loginErrors.password ? "error-border" : ""}`}
                    placeholder={passwordPlaceholder}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (loginErrors.password) setLoginErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    disabled={isLoading}
                    autoComplete="current-password"
                  />
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </span>
                  <button
                    type="button"
                    className="input-toggle-pwd"
                    onClick={() => setShowPassword((prev) => !prev)}
                    tabIndex={-1}
                    title={showPassword ? "Hide passcode" : "Show passcode"}
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>
                {loginErrors.password && (
                  <div className="error-message">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {loginErrors.password}
                  </div>
                )}
              </div>

              <button type="submit" className="submit-btn" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Authorizing Node...
                  </>
                ) : (
                  <>
                    {buttonText}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </>
                )}
              </button>
            </form>

            <div className="card-footer-links">
              <button className="card-link" onClick={() => switchView("forgot")} disabled={isLoading}>
                Forgot Passcode?
              </button>
              <button className="card-link card-link-cyan" onClick={() => switchView("create")} disabled={isLoading}>
                Create an Account
              </button>
            </div>
          </>
        )}

        {/* VIEW: FORGOT PASSWORD FORM */}
        {view === "forgot" && (
          <>
            <div className="card-header">
              <h2>Reset Key</h2>
              <p>Mailpit Handshake Request</p>
            </div>

            {apiError && (
              <div className="api-error-container">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <span>{apiError}</span>
              </div>
            )}

            {forgotSuccessMsg && (
              <div className="success-banner">
                <span className="success-banner-title">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  Handshake Dispatched
                </span>
                <span>{forgotSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleForgotSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Registered Identity Email</label>
                <div className="input-wrapper">
                  <input
                    type="email"
                    className={`card-input ${forgotErrors.email ? "error-border" : ""}`}
                    placeholder="operator@system.com"
                    value={forgotEmail}
                    onChange={(e) => {
                      setForgotEmail(e.target.value);
                      if (forgotErrors.email) setForgotErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    disabled={isLoading}
                    autoComplete="email"
                  />
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </span>
                </div>
                {forgotErrors.email && (
                  <div className="error-message">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {forgotErrors.email}
                  </div>
                )}
              </div>

              <button type="submit" className="submit-btn" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Broadcasting Reset...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </>
                )}
              </button>
            </form>

            <div className="card-footer-links card-footer-single">
              <button className="card-link" onClick={() => switchView("login")} disabled={isLoading}>
                ← Back to Authentication
              </button>
            </div>
          </>
        )}

        {/* VIEW: CREATE USER FORM */}
        {view === "create" && (
          <>
            <div className="card-header">
              <h2>Register Operator</h2>
              <p>Add Secure Cluster Node Profile</p>
            </div>

            {apiError && (
              <div className="api-error-container">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <span>{apiError}</span>
              </div>
            )}

            <form onSubmit={handleCreateSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Operator Username</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className={`card-input ${createErrors.username ? "error-border" : ""}`}
                    placeholder="e.g. cloud_commander"
                    value={createUsername}
                    onChange={(e) => {
                      setCreateUsername(e.target.value);
                      if (createErrors.username) setCreateErrors((prev) => ({ ...prev, username: undefined }));
                    }}
                    disabled={isLoading}
                    autoComplete="username"
                  />
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                </div>
                {createErrors.username && (
                  <div className="error-message">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {createErrors.username}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Identity Email</label>
                <div className="input-wrapper">
                  <input
                    type="email"
                    className={`card-input ${createErrors.email ? "error-border" : ""}`}
                    placeholder="operator@registry.io"
                    value={createEmail}
                    onChange={(e) => {
                      setCreateEmail(e.target.value);
                      if (createErrors.email) setCreateErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    disabled={isLoading}
                    autoComplete="email"
                  />
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </span>
                </div>
                {createErrors.email && (
                  <div className="error-message">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {createErrors.email}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Security Passcode</label>
                <div className="input-wrapper">
                  <input
                    type={showCreatePassword ? "text" : "password"}
                    className={`card-input ${createErrors.password ? "error-border" : ""}`}
                    placeholder="At least 6 characters"
                    value={createPassword}
                    onChange={(e) => {
                      setCreatePassword(e.target.value);
                      if (createErrors.password) setCreateErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    disabled={isLoading}
                    autoComplete="new-password"
                  />
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </span>
                  <button
                    type="button"
                    className="input-toggle-pwd"
                    onClick={() => setShowCreatePassword((prev) => !prev)}
                    tabIndex={-1}
                    title={showCreatePassword ? "Hide passcode" : "Show passcode"}
                  >
                    {showCreatePassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>
                {createErrors.password && (
                  <div className="error-message">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {createErrors.password}
                  </div>
                )}
              </div>

              <button type="submit" className="submit-btn" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Provisioning Node...
                  </>
                ) : (
                  <>
                    Register Profile
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="8.5" cy="7" r="4"></circle>
                      <line x1="20" y1="8" x2="20" y2="14"></line>
                      <line x1="23" y1="11" x2="17" y2="11"></line>
                    </svg>
                  </>
                )}
              </button>
            </form>

            <div className="card-footer-links card-footer-single">
              <button className="card-link" onClick={() => switchView("login")} disabled={isLoading}>
                ← Back to Authentication
              </button>
            </div>
          </>
        )}

        {isLoading && (
          <div className="status-container">
            <span className="spinner-cyan"></span>
            <span className="status-text">
              {view === "login" && "Broadcasting authentication handshake..."}
              {view === "forgot" && "Broadcasting key recovery reset via Mailpit..."}
              {view === "create" && "Broadcasting operator registry update..."}
            </span>
          </div>
        )}
      </div>
    </>
  );
};

export default LoginCard;
