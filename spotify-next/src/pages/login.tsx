import { useState } from "react";
//import "../styles/login.scss";
import Image from "next/image";
import logo1 from "../assestes/s.jpg";
import Link from "next/link";
import Head from "next/head";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import AppleIcon from "@mui/icons-material/Apple";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  const handleContinue = () => {
    if (email.trim() === "") {
      setError(true);
    } else {
      setError(false);
      console.log("Email entered:", email);
    }
  };

  return (
    <>
      <Head>
        <title>Login | Spotify</title>
        <meta name="description" content="Login to your account" />
      </Head>

      <div className="login-container">
        <div className="login-card">
          <div className="logo-wrapper">
            {/* ✅ Use Next.js Image */}
            <Image
              src={logo1}
              alt="Spotify Logo"
              width={120}
              height={120}
              className="logo_img"
            />
          </div>

          <h1>{t("login_page.welcome_back")}</h1>

          <label htmlFor="email">
            {t("login_page.email_or_username")}
          </label>

          <input
            id="email"
            type="text"
            value={email}
            placeholder={t("login_page.enter_email")}
            className={error ? "input-error" : ""}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(false);
            }}
          />

          {error && (
            <p className="error-text">
              <span className="error-icon">!</span>
              {t("login_page.error_message")}
            </p>
          )}

          <button className="continue-btn" onClick={handleContinue}>
            {t("login_page.continue")}
          </button>

          <div className="divider">
            {t("login_page.or")}
          </div>

          <button className="social-btn phone">
            <PhoneIphoneIcon />
            {t("login_page.continue_phone")}
          </button>

          <button className="social-btn google">
            <GoogleIcon />
            {t("login_page.continue_google")}
          </button>

          <button className="social-btn facebook">
            <FacebookIcon />
            {t("login_page.continue_facebook")}
          </button>

          <button className="social-btn apple">
            <AppleIcon />
            {t("login_page.continue_apple")}
          </button>

          <div className="signup-text">
            <span>{t("login_page.no_account")}</span>
            <br />

            {/* ✅ Correct Next.js Link */}
            <Link href="/signup" className="signup-link">
              {t("login_page.signupLink")}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
