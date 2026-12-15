import React from "react";
import SistemComponent from "./SistemComponent";
import SEO from "../../SEO";
import img1 from "./assets/acilim.jpg";
import img2 from "./assets/kol/beyaz-kol.png";
import img3 from "./assets/kol/gumus-kol.png";
import img4 from "./assets/kol/metalikantrasit-kol.png";

export default function DonanımSistemleri({ heading }) {
  return (
    <>
      <SEO
        title="Donanım Sistemleri | Açılım Seçenekleri"
        description="Winsa pencere ve kapı açılım seçenekleri. Çeşitli donanım sistemleri ile ihtiyacınıza uygun çözümler."
        keywords="pencere donanım, kapı donanım, açılım seçenekleri, winsa donanım, pvc aksesuar"
      />
      <SistemComponent title={title} menuItem={menuItem} heading={heading} />
    </>
  );
}

const title = ["Donanım", "Sistemleri"];
const menuItem = [
  {
    imgSource: img1,
    imgDesSource: null,
    imgDesc: "Pencere ve Kapı Açılım Seçenekleri",
    title: "acilim",
    path: "/urunler/donanim-sistemleri",
  },
  {
    imgSource: img2,
    imgDesSource: null,
    imgDesc: "Beyaz Kol Sistemi",
    title: "beyaz-kol",
    path: "/urunler/donanim-sistemleri",
  },
  {
    imgSource: img3,
    imgDesSource: null,
    imgDesc: "Gümüş Kol Sistemi",
    title: "gumus-kol",
    path: "/urunler/donanim-sistemleri",
  },
  {
    imgSource: img4,
    imgDesSource: null,
    imgDesc: "Metalik Antrasit Kol Sistemi",
    title: "metalik-antrasit",
    path: "/urunler/donanim-sistemleri",
  },
];
