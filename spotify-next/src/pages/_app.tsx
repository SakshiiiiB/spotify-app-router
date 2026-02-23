import type { AppProps } from "next/app";
import "../styles/header.scss";
import "../styles/sidebar.scss";
import "../styles/home.scss";
import "../styles/song-details.scss";
import "../styles/trending.scss";
import "../styles/login.scss";
import "../styles/signup.scss"; 
import "../styles/artists.scss";

import "../react/i18n"; // ✅ i18n setup


export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
