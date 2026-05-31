import React, { useState } from "react";

export interface LoginCardProps {
    title?: string;
    subtitle?: string;
    usernamePlaceholder: string;
    passwordPlaceholder: string;
    buttonText?: string;
    onSubmit: (username: string, password: string) => void;
}

export const LoginCard: React.FC<LoginCardProps> = ({
    title = "DevOps Dashboard",
    subtitle = "Secure Gateway Authentication",
    usernamePlaceholder,
    passwordPlaceholder,
    buttonText = "Authenticate",
    onSubmit,
}) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [errors, setErrors] = useState<{ username?: string; password?: string }>({});

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Simple Validation
        const newErrors: { username?: string; password?: string } = {};
        if (!username.trim()) {
            newErrors.username = "Username/Access Key is required";
        }
        if (!password.trim()) {
            newErrors.password = "Security Credential is required";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setIsSubmitting(true);
        setStatusMessage("Establishing secure connection to DevOps clusters...");

        // Simulate standard animation delay before triggering standard submit callback
        setTimeout(() => {
            setStatusMessage("Key approved. Verifying credentials...");
            setTimeout(() => {
                setIsSubmitting(false);
                setStatusMessage("");
                onSubmit(username, password);
            }, 1000);
        }, 1200);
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
          margin-bottom: 2.5rem;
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
          margin-bottom: 1.5rem;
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
          margin-top: 2rem;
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

        .spinner {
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
      `}</style>

            <div className="card-container">
                <div className="card-header">
                    <h2>{title}</h2>
                    <p>{subtitle}</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                        <label className="form-label">Identity Access Key</label>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                className={`card-input ${errors.username ? "error-border" : ""}`}
                                placeholder={usernamePlaceholder}
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value);
                                    if (errors.username) setErrors((prev) => ({ ...prev, username: undefined }));
                                }}
                                disabled={isSubmitting}
                                autoComplete="username"
                            />
                            <span className="input-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                            </span>
                        </div>
                        {errors.username && (
                            <div className="error-message">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="8" x2="12" y2="12"></line>
                                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                                </svg>
                                {errors.username}
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Security Passcode</label>
                        <div className="input-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                className={`card-input ${errors.password ? "error-border" : ""}`}
                                placeholder={passwordPlaceholder}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                                }}
                                disabled={isSubmitting}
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
                        {errors.password && (
                            <div className="error-message">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="8" x2="12" y2="12"></line>
                                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                                </svg>
                                {errors.password}
                            </div>
                        )}
                    </div>

                    <button type="submit" className="submit-btn" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <>
                                <span className="spinner"></span>
                                Connecting...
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

                {statusMessage && (
                    <div className="status-container">
                        <span className="spinner"></span>
                        <span className="status-text">{statusMessage}</span>
                    </div>
                )}
            </div>
        </>
    );
};
export default LoginCard;
