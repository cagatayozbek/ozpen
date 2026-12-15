import React from "react";
import PencereVeKapı from "./sistemler/PencereVeKapı";
import Surme from "./sistemler/Surme";
import PanjurVeKepenk from "./sistemler/PanjurVeKepenk";
import DonanımSistemleri from "./sistemler/DonanımSistemleri";
import { Container } from "@mui/material";
import CamBalkon from "./sistemler/CamBalkon";
import SEO from "../SEO";
import "./sistemler/sistemComponent.css";

export default function Urunler() {
  return (
    <>
      <SEO
        title="Ürünler | PVC Sistemleri"
        description="Özpen PVC ürün kataloğu. Pencere, kapı, sürme, cam balkon, panjur ve kepenk sistemleri. Winsa kalitesiyle Ankara'da."
        keywords="pvc pencere, pvc kapı, cam balkon, sürme sistem, panjur, kepenk, winsa ürünleri"
      />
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
