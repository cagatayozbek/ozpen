import React from "react";
import PencereVeKapı from "./sistemler/PencereVeKapı";
import Surme from "./sistemler/Surme";
import PanjurVeKepenk from "./sistemler/PanjurVeKepenk";
import DonanımSistemleri from "./sistemler/DonanımSistemleri";
import { Container } from "@mui/material";
import CamBalkon from "./sistemler/CamBalkon";
import "./sistemler/sistemComponent.css";

export default function Urunler() {
  return (
    <>
      <Container>
        <h1 className="sistem-title" style={{ marginTop: 50 }}>
          Winsa PVC <span className="highlight">Ürünleri</span>
        </h1>
        <PencereVeKapı />
        <Surme />
        <PanjurVeKepenk />
        <DonanımSistemleri />
        <CamBalkon />
      </Container>
    </>
  );
}
