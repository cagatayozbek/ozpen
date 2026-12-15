import React, { useId, useState } from "react";
import { Box, Button, Stack } from "@mui/material";

export const MAP_DIRECTIONS_URL = "https://maps.app.goo.gl/HWU1RcuSgUBs6RAt5";
const MAP_EMBED_URL = "https://maps.google.com/maps?q=BA%C5%9EKENT%20%C3%96ZPEN%20PVC%20%7C%20W%C4%B0NSA&z=15&hl=tr&output=embed";

export default function BusinessMap({ height = 400 }) {
  const [open, setOpen] = useState(false);
  const mapId = useId();

  return (
    <>
      <Stack direction="row" flexWrap="wrap" useFlexGap gap={1} justifyContent="center">
        <Button type="button" variant="outlined" aria-expanded={open} aria-controls={mapId} onClick={() => setOpen(!open)}>
          {open ? "Haritayı kapat" : "Google Haritalar’ı göster"}
        </Button>
        <Button href={MAP_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
          Yol tarifi al
        </Button>
      </Stack>
      <div id={mapId} hidden={!open}>
        {open && (
          <Box sx={{ mt: 2, borderRadius: 2, overflow: "hidden" }}>
            <Box component="iframe" title="Google Haritalar’da Başkent Özpen" src={MAP_EMBED_URL}
              referrerPolicy="no-referrer" allowFullScreen sx={{ display: "block", width: "100%", height, border: 0 }} />
          </Box>
        )}
      </div>
    </>
  );
}
