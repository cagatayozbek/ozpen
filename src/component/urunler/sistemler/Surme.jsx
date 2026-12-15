import React from "react";
import SistemComponent from "./SistemComponent";
import SEO from "../../SEO";
import img1 from "./assets/surme/plus.png";
import img2 from "./assets/surme/plus1.png";
import img3 from "./assets/surme/slide1.png";
import img4 from "./assets/surme/panorama.png";
import img5 from "./assets/surme/panorama1.png";
import img6 from "./assets/surme/lotus.png";
import img7 from "./assets/surme/lotus1.png";

export default function Surme({ heading }) {
  return (
    <>
      <SEO
        title="Sürme Sistemleri | Winsa"
        description="Winsa sürme sistemleri. Comfort Slide Plus, Comfort Slide, Panorama HS-76, Lotus. Kolay kullanım ve mükemmel sızdırmazlık."
        keywords="sürme pencere, sürme kapı, comfort slide, panorama, lotus, winsa sürme, sürme sistem"
      />
      <SistemComponent title={title} menuItem={menuItem} heading={heading} />
    </>
  );
}

const title = ["Sürme", "Sistemleri"];

const menuItem = [
  {
    imgSource: img1,
    imgDesSource: img2,
    imgDesc: "Kolay Kullanım Ve Sızdırmazlık",
    title: "plus",
    path: "/urunler/surme-sistemleri/comfort-slide-plus",
  },
  {
    imgSource: img1,
    imgDesSource: img3,
    imgDesc: "Kolay Kullanım Ve Sızdırmazlık",
    title: "slide",
    path: "/urunler/surme-sistemleri/comfort-slide",
  },
  {
    imgSource: img4,
    imgDesSource: img5,
    imgDesc: "Sınırsız Perspektif",
    title: "panorama",
    path: "/urunler/surme-sistemleri/panorama-hs-76",
  },
  {
    imgSource: img6,
    imgDesSource: img7,
    imgDesc: "Modern, Estetik ve Sade",
    title: "panorama",
    path: "/urunler/surme-sistemleri/lotus",
  },
];
