"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/router";
import Head from "next/head";
//import "../styles/signup.scss";
import logo1 from "../assestes/s.jpg";
import GoogleIcon from "@mui/icons-material/Google";
import AppleIcon from "@mui/icons-material/Apple";
import { useTranslation } from "react-i18next";
import Image from "next/image";

type SignupFormData = {
  name: string;
  age: number;
  contact: string;
  email: string;
  password: string;
};

const Signup = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>();

  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

const onSubmit = () => {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);

  const newOtp = String(array[0]).slice(0, 6);

  setGeneratedOtp(newOtp);
  setShowOtp(true);
  setOtp("");
  setOtpError("");
  setTimer(30);
  setCanResend(false);
};



  const handleVerifyOtp = () => {
    if (!otp) {
      setOtpError(t("signup_page.otpRequired"));
      return;
    }

    if (otp.length !== 6) {
      setOtpError(t("signup_page.otpLength"));
      return;
    }

    if (otp !== generatedOtp) {
      setOtpError(t("signup_page.otpInvalid"));
      return;
    }

    setVerifying(true);

    setTimeout(() => {
      setVerifying(false);
      setShowOtp(false);
      setShowSuccess(true);
    }, 1200);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    router.push("/login"); // ✅ Next.js navigation
  };

  useEffect(() => {
    if (!showOtp || timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          setCanResend(true);
          clearInterval(interval);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [showOtp, timer]);
const handleResendOtp = () => {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);

  const newOtp = String(array[0]).slice(0, 6);

  setGeneratedOtp(newOtp);
  setTimer(30);
  setCanResend(false);
  setOtp("");
  setOtpError("");
};

  return (
    <>
      <Head>
        <title>Signup | Spotify</title>
        <meta
          name="description"
          content="Create a Spotify account to access your favorite songs."
        />
      </Head>

      <div className="signup-container">
        <div className="signup-card">
          <div className="logo">
            <Image
  src={logo1}
  alt="Spotify Logo"
  className="logo_img"
  width={150}
  height={150}
/>

          </div>

          <h1>{t("signup_page.title")}</h1>

          <form onSubmit={handleSubmit(onSubmit)}>
            <label>{t("signup_page.name")}</label>
            <input {...register("name", { required: true })} />
            {errors.name && (
              <p className="error-text">{t("signup_page.nameRequired")}</p>
            )}

            <label>{t("signup_page.age")}</label>
            <input type="number" {...register("age", { required: true })} />
            {errors.age && (
              <p className="error-text">{t("signup_page.ageRequired")}</p>
            )}

            <label>{t("signup_page.contact")}</label>
            <input {...register("contact", { required: true })} />
            {errors.contact && (
              <p className="error-text">
                {t("signup_page.contactRequired")}
              </p>
            )}

            <label>{t("signup_page.email")}</label>
            <input {...register("email", { required: true })} />
            {errors.email && (
              <p className="error-text">{t("signup_page.emailRequired")}</p>
            )}

            <label>{t("signup_page.password")}</label>
            <input type="password" {...register("password", { required: true })} />
            {errors.password && (
              <p className="error-text">
                {t("signup_page.passwordRequired")}
              </p>
            )}

            <button type="submit" className="next-btn">
              {t("signup_page.button")}
            </button>
          </form>

          <div className="divider">{t("signup_page.or")}</div>

          <button className="social-btn google">
            <GoogleIcon /> {t("signup_page.googleSignup")}
          </button>

          <button className="social-btn apple">
            <AppleIcon /> {t("signup_page.appleSignup")}
          </button>

          <div className="signup-text">
            <span>{t("signup_page.alreadyAccount")}</span>
            <Link href="/login">
              {t("signup_page.loginLink")}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
