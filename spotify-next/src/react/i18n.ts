import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    debug: false,

    interpolation: {
      escapeValue: false,
    },

    detection: {
  order: ["localStorage", "navigator"],
  caches: ["localStorage"],
},

    resources: {
      // ================= ENGLISH =================
      en: {
        translation: {
          // ===== HEADER =====
          header: {
            searchPlaceholder: "What do you want to play?",
            premium: "Premium",
            support: "Support",
            download: "Download",
            installApp: "Install App",
            signup: "Sign up",
            login: "Log in",
          },

          // ===== SIDEBAR =====
          your_library: "Your Library",
          create: "Create",
          create_playlist_title: "Create your first playlist",
          create_playlist_desc: "It's easy, we'll help you",
          create_playlist_btn: "Create playlist",
          podcast_title: "Let's find some podcasts to follow",
          podcast_desc: "We'll keep you updated on new episodes",
          browse_podcasts: "Browse podcasts",
          trending_songs: "Trending Songs",
          popular_artists: "Popular artists",
          legal: "Legal",
          privacy: "Privacy Policy",
          cookies: "Cookies",
          accessibility: "Accessibility",

          // ===== LOGIN =====
          login_page: {
            welcome_back: "Welcome back",
          email_or_username: "Email or username",
          enter_email: "Enter your email or username",
          continue: "Continue",
          or: "or",
          no_account: "Don't have an account?",
          signupLink: "Sign up",
          continue_phone: "Continue with phone number",
          continue_google: "Continue with Google",
          continue_facebook: "Continue with Facebook",
          continue_apple: "Continue with Apple",
          },

          // ===== SIGNUP =====
          signup_page: {
            title: "Sign up for free",
            name: "Full Name",
            email: "Email address",
            age: "Age",
            contact: "Contact Number",
            password: "Password",
            button: "Sign Up",
            or: "or",
            googleSignup: "Sign up with Google",
            appleSignup: "Sign up with Apple",
            alreadyAccount: "Already have an account?",
            loginLink: "Log in",
          },
        },
      },

      // ================= HINDI =================
      hi: {
        translation: {
          // ===== HEADER =====
          header: {
            searchPlaceholder: "आप क्या सुनना चाहते हैं?",
            premium: "प्रीमियम",
            support: "सहायता",
            download: "डाउनलोड",
            installApp: "ऐप इंस्टॉल करें",
            signup: "साइन अप",
            login: "लॉग इन",
          },

          // ===== SIDEBAR =====
          your_library: "आपकी लाइब्रेरी",
          create: "बनाएं",
          create_playlist_title: "अपनी पहली प्लेलिस्ट बनाएं",
          create_playlist_desc: "यह आसान है, हम आपकी मदद करेंगे",
          create_playlist_btn: "प्लेलिस्ट बनाएं",
          podcast_title: "पॉडकास्ट खोजें",
          podcast_desc: "हम आपको नए एपिसोड्स के बारे में बताएंगे",
          browse_podcasts: "पॉडकास्ट ब्राउज़ करें",
          trending_songs: "ट्रेंडिंग गाने",
          popular_artists: "लोकप्रिय कलाकार",
          legal: "कानूनी",
          privacy: "गोपनीयता नीति",
          cookies: "कुकीज़",
          accessibility: "सुलभता",

          // ===== LOGIN =====
          login_page: {
          welcome_back: "Welcome back",
          email_or_username: "Email or username",
          enter_email: "Enter your email or username",
          continue: "Continue",
          or: "or",
          no_account: "Don't have an account?",
          signupLink: "Sign up",
          continue_phone: "Continue with phone number",
          continue_google: "Continue with Google",
          continue_facebook: "Continue with Facebook",
          continue_apple: "Continue with Apple",

          },

          // ===== SIGNUP =====
          signup_page: {
            title: "मुफ्त में साइन अप करें",
            name: "पूरा नाम",
            email: "ईमेल पता",
            age: "आयु",
            contact: "संपर्क नंबर",
            password: "पासवर्ड",
            button: "साइन अप",
            googleSignup: "Google के साथ साइन अप करें",
            appleSignup: "Apple के साथ साइन अप करें",
            or: "या",
            alreadyAccount: "क्या आपका पहले से अकाउंट है?",
            loginLink: "लॉग इन करें",
          },
        },
      },
    },
  });

export default i18n;
