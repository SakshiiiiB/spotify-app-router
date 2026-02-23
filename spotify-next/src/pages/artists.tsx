import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import Image from "next/image";

import artist1 from "../assestes/artist1.jpg";
import artist2 from "../assestes/artist2.jpg";
import artist3 from "../assestes/artist3.jpg";
import artist4 from "../assestes/artist4.jpg";

const Artists = () => {
  const { t } = useTranslation();

  const artists = [
    { name: "Pritam", image: artist1 },
    { name: "A.R. Rahman", image: artist2 },
    { name: "Arijit Singh", image: artist3 },
    { name: "Sachin-Jigar", image: artist4 },
  ];

  return (
    <Box className="section">
      <Box className="section-header">
      <Typography variant="h3" color="white" fontFamily="Times New Roman" mb={2}>
          {t("popular_artists")}
        </Typography>
      </Box>

      <Box className="cards">
        {artists.map((artist, index) => (
          <Box className="card" key={index} textAlign="center">
            <Box className="artist-card">
              {/* ✅ Use Next.js Image instead of Avatar */}
             <Image
                  src={artist.image}
                  alt={artist.name}
                  width={140}
                  height={140}
                  className="artist-image"
              />


              <div className="play-btn">▶</div>
            </Box>

            <Typography color="white" mt={1}>
              {artist.name}
            </Typography>

            <Typography color="gray" fontSize={14}>
              Artist
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Artists;
