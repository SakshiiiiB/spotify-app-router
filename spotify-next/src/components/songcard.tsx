import React from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { Song } from "../types/song";
//import "../styles/trending.scss";

interface SongCardProps {
  song: Song;
}

const SongCard: React.FC<SongCardProps> = ({ song }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/details/${song.id}`);
  };

  return (
    <div className="song-card" onClick={handleClick}>
      <div className="song-image">
        <Image
          src={song.image}
          alt={song.title}
          width={200}
          height={200}
        />
      </div>

      <div className="song-info">
        <h4>{song.title}</h4>
        <p>{song.artist}</p>
      </div>
    </div>
  );
};

export default SongCard;
