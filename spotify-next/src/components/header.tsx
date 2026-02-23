import React from "react";
import { Box, InputBase, Button } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import DownloadIcon from "@mui/icons-material/Download";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";

import logo1 from "../assestes/logo1.jpg"; // ✅ fix spelling
//import "../styles/header.scss";

type HeaderProps = {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
};

const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
}) => {
  const { t } = useTranslation();

  return (
    <Box className="header">
      {/* LEFT */}
      <Box className="header-left">
        {/* ✅ Logo */}
        <Image
          src={logo1}
          alt="Spotify Logo"
          width={40}
          height={40}
          className="logo"
        />

        <HomeIcon className="home-icon" />

        <Box className="search">
          <SearchIcon />
          <InputBase
            placeholder={t("header.searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Box>
      </Box>

      {/* RIGHT */}
      <Box className="header-right">
        <Button color="inherit">{t("header.premium")}</Button>
        <Button color="inherit">{t("header.support")}</Button>
        <Button color="inherit">{t("header.download")}</Button>

        <Button color="inherit" startIcon={<DownloadIcon />}>
          {t("header.installApp")}
        </Button>

        {/* ✅ Next.js Link */}
        <Link href="/signup" passHref>
          <Button className="signup-btn">
            {t("header.signup")}
          </Button>
        </Link>

        <Link href="/login" passHref>
          <Button
            variant="contained"
            className="login-btn"
          >
            {t("header.login")}
          </Button>
        </Link>
      </Box>
    </Box>
  );
};

export default Header;
