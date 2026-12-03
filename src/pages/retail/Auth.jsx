
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Smartphone,
  UserRound,
  Mail,
  LockKeyhole,
  Sparkles,
  CheckCircle2,
   ShoppingBag,
  Package,
} from "lucide-react";


const Auth = () => {
  const [accountType, setAccountType] = useState("retail");
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [mobile, setMobile] = useState("");
  const [notice, setNotice] = useState("");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setOtpStep(false);
    setNotice("");
  };

  const handleSendOtp = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setNotice("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setNotice(
      "Frontend preview: connect your OTP service to send and verify the code."
    );
    setOtpStep(true);
  };

  // const handleRegister = (e) => {
  //   e.preventDefault();
  //   setNotice(
  //     "Registration form is ready. Connect your backend API to create customer accounts."
  //   );
  // };
const handleRegister = (e) => {
  e.preventDefault();

  const registrationData = {
    accountType,
  };

  console.log(registrationData);

  setNotice(
    `${accountType === "retail" ? "Retail" : "Wholesale"} registration form is ready. Connect your backend API.`
  );
};
  return (
    <main className="auth-page">
      <section className="auth-shell">
        {/* LEFT VISUAL PANEL */}
        <div className="auth-visual">
          <div className="auth-visual-pattern" />

          <Link to="/" className="auth-brand">
            <span className="auth-brand-mark">S</span>
            <span>
              <strong>Sudhanjali</strong>
              <small>DIVINE ESSENTIALS</small>
            </span>
          </Link>

          <div className="auth-visual-content">
            <span className="auth-visual-kicker">
              <Sparkles size={16} /> A LITTLE MORE DIVINE
            </span>

            <h1>
              Bring home
              <br />
              <em>the blessings.</em>
            </h1>

            <p>
              Your spiritual journey begins here. Discover thoughtfully
              selected pooja essentials for every ritual, celebration and
              sacred moment.
            </p>

            <div className="auth-visual-points">
              <div>
                <span><CheckCircle2 size={17} /></span>
                Thoughtfully selected essentials
              </div>
              <div>
                <span><CheckCircle2 size={17} /></span>
                A seamless shopping experience
              </div>
              <div>
                <span><CheckCircle2 size={17} /></span>
                Made for your sacred moments
              </div>
            </div>
          </div>

          <div className="auth-visual-bottom">
            <span>ॐ</span>
            <p>May every prayer bring peace and prosperity.</p>
          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="auth-form-panel">
          <div className="auth-mobile-brand">
            <Link to="/" className="auth-brand auth-brand-dark">
              <span className="auth-brand-mark">S</span>
              <span>
                <strong>Sudhanjali</strong>
                <small>DIVINE ESSENTIALS</small>
              </span>
            </Link>
          </div>

          <div className="auth-form-container">
            <div className="auth-welcome">
              <span className="auth-small-label">
                WELCOME TO SUDHANJALI
              </span>
              <h2>
                {activeTab === "login" ? (
                  <>Welcome <em>Back!</em></>
                ) : (
                  <>Create Your <em>Account</em></>
                )}
              </h2>
              <p>
                {activeTab === "login"
                  ? "Sign in to continue your shopping journey."
                  : "Join us and make every ritual a little more special."}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                type="button"
                className={activeTab === "login" ? "active" : ""}
                onClick={() => handleTabChange("login")}
              >
                Login
              </button>
              <button
                type="button"
                className={activeTab === "register" ? "active" : ""}
                onClick={() => handleTabChange("register")}
              >
                Create Account
              </button>
            </div>

            {activeTab === "login" ? (
              <div className="auth-login-content">
                {!otpStep ? (
                  <form onSubmit={handleSendOtp}>
                    <div className="auth-field">
                      <label htmlFor="login-mobile">Mobile Number</label>
                      <div className="auth-input-wrap">
                        <Smartphone size={20} />
                        <span className="auth-country-code">+91</span>
                        <input
                          id="login-mobile"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="Enter your 10-digit number"
                          value={mobile}
                          onChange={(e) => {
                            setMobile(e.target.value.replace(/\D/g, ""));
                            setNotice("");
                          }}
                          required
                        />
                      </div>
                    </div>

                    <div className="auth-login-info">
                      <ShieldCheck size={19} />
                      <p>
                        We'll help you sign in securely using a one-time
                        password (OTP).
                      </p>
                    </div>

                    <button type="submit" className="auth-submit-btn">
                      Continue with OTP <ArrowRight size={19} />
                    </button>
                  </form>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setNotice(
                        "OTP verification UI is ready. Connect your OTP verification API to complete login."
                      );
                    }}
                  >
                    <button
                      type="button"
                      className="auth-back-btn"
                      onClick={() => {
                        setOtpStep(false);
                        setNotice("");
                      }}
                    >
                      <ArrowLeft size={17} /> Change mobile number
                    </button>

                    <div className="auth-otp-heading">
                      <div className="auth-otp-icon">
                        <Smartphone size={25} />
                      </div>
                      <h3>Verify Your Number</h3>
                      <p>
                        Enter the 6-digit OTP for <strong>+91 {mobile}</strong>
                      </p>
                    </div>

                    <div className="auth-field">
                      <label htmlFor="login-otp">One-Time Password</label>
                      <input
                        id="login-otp"
                        className="auth-otp-input"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="Enter 6-digit OTP"
                        required
                      />
                    </div>

                    <button type="submit" className="auth-submit-btn">
                      Verify & Login <ArrowRight size={19} />
                    </button>
                    <p className="auth-resend-text">
                      Didn't receive the code?{" "}
                      <button
                        type="button"
                        onClick={() =>
                          setNotice(
                            "Connect your OTP service to enable resend functionality."
                          )
                        }
                      >
                        Resend OTP
                      </button>
                    </p>
                  </form>
                )}
              </div>
            ) : (
              <form className="auth-register-form" onSubmit={handleRegister}>
                <div className="auth-field">
                  {/* option select */}
                  {/* ACCOUNT TYPE SELECTION */}
<div className="auth-field">
  <label>Choose Your Account Type</label>

  <div className="auth-account-types">
    <label className={`auth-account-card ${accountType === "retail" ? "selected" : ""}`}>
      <input
        type="radio"
        name="accountType"
        value="retail"
        checked={accountType === "retail"}
        onChange={(e) => setAccountType(e.target.value)}
      />

      <div className="auth-account-icon">
        <ShoppingBag size={23} />
      </div>

      <div>
        <strong>Retail Customer</strong>
        <p>Shop products for personal and daily pooja needs.</p>
      </div>

      {accountType === "retail" && (
        <CheckCircle2 className="auth-account-check" size={20} />
      )}
    </label>

    <label className={`auth-account-card ${accountType === "wholesale" ? "selected" : ""}`}>
      <input
        type="radio"
        name="accountType"
        value="wholesale"
        checked={accountType === "wholesale"}
        onChange={(e) => setAccountType(e.target.value)}
      />

      <div className="auth-account-icon">
        <Package size={23} />
      </div>

      <div>
        <strong>Wholesale Customer</strong>
        <p>Buy products in bulk with wholesale pricing.</p>
      </div>

      {accountType === "wholesale" && (
        <CheckCircle2 className="auth-account-check" size={20} />
      )}
    </label>
  </div>
</div>
                  {/* end option select */}
                  <label htmlFor="register-name">Full Name</label>
                  <div className="auth-input-wrap">
                    <UserRound size={20} />
                    <input
                      id="register-name"
                      type="text"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-email">Email Address</label>
                  <div className="auth-input-wrap">
                    <Mail size={20} />
                    <input
                      id="register-email"
                      type="email"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-mobile">Mobile Number</label>
                  <div className="auth-input-wrap">
                    <Smartphone size={20} />
                    <span className="auth-country-code">+91</span>
                    <input
                      id="register-mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-password">Create Password</label>
                  <div className="auth-input-wrap">
                    <LockKeyhole size={20} />
                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                <label className="auth-terms-check">
                  <input type="checkbox" required />
                  <span>
                    I agree to the{" "}
                    <Link to="/terms-conditions">Terms & Conditions</Link> and{" "}
                    <Link to="/privacy-policy">Privacy Policy</Link>.
                  </span>
                </label>

                <button type="submit" className="auth-submit-btn">
                  Create My Account <ArrowRight size={19} />
                </button>
              </form>
            )}

            {notice && (
              <div className="auth-notice" role="status">
                {notice}
              </div>
            )}

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <Link to="/shop" className="auth-guest-btn">
              Continue as Guest <ArrowRight size={18} />
            </Link>

            <p className="auth-bottom-note">
              By continuing, you agree to our{" "}
              <Link to="/terms-conditions">Terms of Service</Link>.
            </p>
          </div>

          <div className="auth-panel-footer">
            <span>© {new Date().getFullYear()} Sudhanjali</span>
            <span>Made with care for your sacred moments</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Auth;
