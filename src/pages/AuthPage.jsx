import { useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Home,
  Landmark,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import "../styles/AuthPage.css";

const getPasswordStrength = (pwd) => {
  if (!pwd) return { score: 0, label: "", color: "#e2e8f0" };
  let score = 0;
  if (pwd.length >= 6) score += 1;
  if (/[A-Z]/.test(pwd)) score += 1;
  if (/[0-9]/.test(pwd)) score += 1;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

  if (score <= 1) return { score: 25, label: "Weak", color: "#dc2626" };
  if (score === 2) return { score: 50, label: "Fair", color: "#d97706" };
  if (score === 3) return { score: 75, label: "Good", color: "#0284c7" };
  return { score: 100, label: "Strong", color: "#059669" };
};

const SERVER_ERROR = "Could not reach the server. Please try again.";

function AuthPage({ onBack, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const strength = getPasswordStrength(formData.password);
  const showError = (message) => setStatus({ type: "error", message });

  const switchMode = (loginMode) => {
    setIsLogin(loginMode);
    setErrors({});
    setStatus({ type: "", message: "" });
    setCapsLockOn(false);
  };

  const handleKeyEvent = (e) => {
    if (typeof e.getModifierState === "function") {
      setCapsLockOn(e.getModifierState("CapsLock"));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[\d\s\-()]{8,15}$/;

    if (!isLogin) {
      if (!formData.fullName.trim()) {
        nextErrors.fullName = "Full name is required.";
      } else if (formData.fullName.trim().length < 2) {
        nextErrors.fullName = "Enter at least 2 characters.";
      }

      if (!formData.phone.trim()) {
        nextErrors.phone = "Phone number is required.";
      } else if (!phoneRegex.test(formData.phone.trim())) {
        nextErrors.phone = "Enter a valid phone number.";
      }
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      nextErrors.password = "Password is required.";
    } else if (!isLogin && formData.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (!isLogin) {
      if (!formData.confirmPassword) {
        nextErrors.confirmPassword = "Please confirm your password.";
      } else if (formData.password !== formData.confirmPassword) {
        nextErrors.confirmPassword = "Passwords do not match.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (!validate()) return;

    const email = formData.email.trim().toLowerCase();
    localStorage.removeItem("nri_users");

    try {
      if (isLogin) {
        // The login API expects form data, with the email sent as "username".
        const res = await fetch("/api/v1/auth/login", {
          method: "POST",
          body: new URLSearchParams({ username: email, password: formData.password }),
        });
        if (!res.ok) {
          showError(res.status === 401 ? "Invalid email or password." : SERVER_ERROR);
          return;
        }
        const { access_token: token } = await res.json();
        const meRes = await fetch("/api/v1/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!meRes.ok) {
          showError(SERVER_ERROR);
          return;
        }
        const me = await meRes.json();
        const user = { fullName: me.full_name, email: me.email, phone: me.phone };
        localStorage.setItem("nri_token", token);
        localStorage.setItem("nri_active_user", JSON.stringify(user));
        setStatus({ type: "success", message: `Welcome back, ${user.fullName}!` });
        if (onLoginSuccess) {
          onLoginSuccess(user);
        }
      } else {
        const res = await fetch("/api/v1/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            full_name: formData.fullName.trim(),
            email,
            phone: formData.phone.trim(),
            password: formData.password,
          }),
        });
        if (res.status === 409) {
          setErrors({ email: "An account with this email already exists." });
          return;
        }
        if (!res.ok) {
          showError(res.status === 422 ? "Please check your details and try again." : SERVER_ERROR);
          return;
        }
        setStatus({ type: "success", message: "Account created successfully! Please log in." });
        setFormData((prev) => ({ ...prev, password: "", confirmPassword: "" }));
        setIsLogin(true);
      }
    } catch {
      showError(SERVER_ERROR);
    }
  };

  return (
    <div className="auth-page">
      {/* Left Brand Side */}
      <aside className="auth-brand">
        <div className="auth-logo-row">
          <div className="auth-logo-box">N</div>
          <div className="auth-logo-text">
            <strong>NRI SETTLE EASY</strong>
            <span>YOUR JOURNEY HOME</span>
          </div>
        </div>

        <div className="auth-brand-copy">
          <span className="auth-badge">Trusted Relocation Portal</span>
          <h1>Your trusted partner for moving back to India.</h1>
          <p>
            Manage housing, banking, documentation, and local assistance in one
            clean portal designed for NRIs worldwide.
          </p>
          <ul className="auth-points">
            <li>
              <span className="auth-point-icon"><Home size={16} /></span>
              Verified Housing & Relocation Support
            </li>
            <li>
              <span className="auth-point-icon"><Landmark size={16} /></span>
              Banking, PAN & Tax Setup Guidance
            </li>
            <li>
              <span className="auth-point-icon"><ShieldCheck size={16} /></span>
              Dedicated Local Case Coordinators
            </li>
          </ul>
        </div>

        <div className="auth-brand-bottom">
          <div className="auth-testimonial">
            “NRI Settle Easy made our move from the US to Pune completely stress-free.”
            <strong>— Priya & Arjun Mehta, Returned 2026</strong>
          </div>
          <div className="auth-stats">
            <div className="auth-stat"><strong>15+</strong><span>Countries</span></div>
            <div className="auth-stat"><strong>24/7</strong><span>Support</span></div>
            <div className="auth-stat"><strong>100%</strong><span>Digital</span></div>
          </div>
        </div>
      </aside>

      {/* Right Form Side */}
      <main className="auth-form-side">
        <div className="auth-card">
          {onBack && (
            <button type="button" className="auth-back-btn" onClick={onBack}>
              <ArrowLeft size={15} /> Back to Home
            </button>
          )}

          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${isLogin ? "active" : ""}`}
              onClick={() => switchMode(true)}
            >
              Log In
            </button>
            <button
              type="button"
              className={`auth-tab ${!isLogin ? "active" : ""}`}
              onClick={() => switchMode(false)}
            >
              Register
            </button>
          </div>

          <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <p className="auth-subtitle">
            {isLogin
              ? "Sign in to continue to NRI Settle Easy."
              : "Fill in your details to get started."}
          </p>

          {status.message && (
            <div className={`auth-alert ${status.type}`}>{status.message}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {!isLogin && (
              <>
                <div className="auth-field">
                  <label htmlFor="fullName">Full Name</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon"><User size={16} /></span>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={errors.fullName ? "is-error" : ""}
                    />
                  </div>
                  {errors.fullName && <span className="auth-error">{errors.fullName}</span>}
                </div>

                <div className="auth-field">
                  <label htmlFor="phone">Phone Number</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon"><Phone size={16} /></span>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className={errors.phone ? "is-error" : ""}
                    />
                  </div>
                  {errors.phone && <span className="auth-error">{errors.phone}</span>}
                </div>
              </>
            )}

            <div className="auth-field">
              <label htmlFor="email">Email Address</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon"><Mail size={16} /></span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "is-error" : ""}
                />
              </div>
              {errors.email && <span className="auth-error">{errors.email}</span>}
            </div>

            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon"><Lock size={16} /></span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={isLogin ? "Enter your password" : "Min. 6 characters"}
                  value={formData.password}
                  onChange={handleChange}
                  onKeyUp={handleKeyEvent}
                  onKeyDown={handleKeyEvent}
                  className={`has-toggle ${errors.password ? "is-error" : ""}`}
                />
                <button
                  type="button"
                  className="auth-pwd-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {capsLockOn && <div className="auth-caps-warn">Caps Lock is on</div>}
              {errors.password && <span className="auth-error">{errors.password}</span>}

              {!isLogin && formData.password && (
                <div className="auth-strength">
                  <div className="auth-strength-track">
                    <div
                      className="auth-strength-bar"
                      style={{
                        width: `${strength.score}%`,
                        backgroundColor: strength.color,
                      }}
                    />
                  </div>
                  <span style={{ color: strength.color }}>
                    Password strength: {strength.label}
                  </span>
                </div>
              )}
            </div>

            {!isLogin && (
              <div className="auth-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon"><Lock size={16} /></span>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={errors.confirmPassword ? "is-error" : ""}
                  />
                </div>
                {errors.confirmPassword && (
                  <span className="auth-error">{errors.confirmPassword}</span>
                )}
              </div>
            )}

            <button type="submit" className="auth-submit-btn">
              {isLogin ? "Log In" : "Create Account"}
            </button>
          </form>

          {isLogin && (
            <>
              <div className="auth-divider">or continue with</div>
              <div className="auth-social-row">
                <button
                  type="button"
                  className="auth-social-btn"
                  onClick={() =>
                    setStatus({ type: "success", message: "Google Sign-In will connect via backend OAuth." })
                  }
                >
                  Google
                </button>
                <button
                  type="button"
                  className="auth-social-btn"
                  onClick={() =>
                    setStatus({ type: "success", message: "Microsoft SSO will connect via backend OAuth." })
                  }
                >
                  Microsoft
                </button>
              </div>
            </>
          )}

          <p className="auth-switch-text">
            {isLogin ? "New to NRI Settle Easy?" : "Already have an account?"}
            <button type="button" onClick={() => switchMode(!isLogin)}>
              {isLogin ? "Register" : "Log In"}
            </button>
          </p>

          <div className="auth-secure-note">
            <ShieldCheck size={14} /> Protected with secure authentication
          </div>
        </div>
      </main>
    </div>
  );
}

export default AuthPage;