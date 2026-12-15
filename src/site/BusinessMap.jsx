import React from "react";
import { Box } from "@mui/material";

export const MAP_DIRECTIONS_URL = "https://maps.app.goo.gl/HWU1RcuSgUBs6RAt5";
// Yer sorgulu embed: Google haritayı her ekran genişliğinde işletmenin üzerine ortalar.
const MAP_EMBED_URL = "https://maps.google.com/maps?q=BA%C5%9EKENT%20%C3%96ZPEN%20PVC%20%7C%20W%C4%B0NSA&z=15&hl=tr&output=embed";

export default function BusinessMap({ height = 400, rounded = false }) {
  return (
    <Box sx={{ position: "relative", width: "100%", height, ...(rounded && { borderRadius: "12px", overflow: "hidden" }) }}>
      <iframe
        title="Başkent Özpen"
        src={MAP_EMBED_URL}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </Box>
  );
}
