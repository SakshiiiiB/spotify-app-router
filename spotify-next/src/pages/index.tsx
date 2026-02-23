import { useState } from "react";
import Head from "next/head";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Trending from "./trending";
import Artists from "./artists";
//import "../styles/home.scss";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      {/* ✅ Next.js SEO using Head */}
      <Head>
        <title>Home | Spotify</title>
        <meta
          name="description"
          content="Browse and discover music on Spotify."
        />
        <meta
          name="keywords"
          content="spotify home, music app home, spotify clone"
        />
      </Head>

      <div className="home">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div className="home-body">
          {/* LEFT SIDEBAR */}
          <Sidebar />

          {/* RIGHT MAIN CONTENT */}
          <div className="home-main">
            <Trending searchQuery={searchQuery} />
            <Artists />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
