//import "../styles/sidebar.scss";
import AddIcon from "@mui/icons-material/Add";
import LanguageIcon from "@mui/icons-material/Language";
import { useTranslation } from "react-i18next";

const Sidebar = () => {
  const { i18n, t } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "hi" : "en";
    i18n.changeLanguage(newLang);
  };

  return (
    <>
      <div className="sidebar">
        <div className="library-header">
          <h2>{t("your_library")}</h2>
          <button className="create-btn">
            <AddIcon />
            <span>{t("create")}</span>
          </button>
        </div>

        <div className="library-card">
          <h4>{t("create_playlist_title")}</h4>
          <p>{t("create_playlist_desc")}</p>
          <button>{t("create_playlist_btn")}</button>
        </div>

        <div className="library-card">
          <h4>{t("podcast_title")}</h4>
          <p>{t("podcast_desc")}</p>
          <button>{t("browse_podcasts")}</button>
        </div>

        {/* DESKTOP FOOTER */}
        <div className="sidebar-footer">
          <div className="links">
            <span>{t("legal")}</span>
            <span>{t("privacy")}</span>
            <span>{t("cookies")}</span>
            <span>{t("accessibility")}</span>
          </div>

          <button className="language-btn" onClick={toggleLanguage}>
            <LanguageIcon />
            {i18n.language === "en" ? "English" : "हिंदी"}
          </button>
        </div>
      </div>

      {/* MOBILE FOOTER */}
      <div className="mobile-footer">
        <div className="links">
          <span>{t("legal")}</span>
          <span>{t("privacy")}</span>
          <span>{t("cookies")}</span>
          <span>{t("accessibility")}</span>
        </div>

        <button className="language-btn" onClick={toggleLanguage}>
          <LanguageIcon />
          {i18n.language === "en" ? "English" : "हिंदी"}
        </button>
      </div>
    </>
  );
};

export default Sidebar;

