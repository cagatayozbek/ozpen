import React from "react";
import SistemComponent from "./SistemComponent";
import SEO from "../../SEO";
import img1 from "./assets/yenidorado76jpg_29-01-2021_18-31-47.jpg";
import img2 from "./assets/yeni-dorado-76png-29-01-2021-18-33-55png_12-03-2024_14-39-02.png";
import img3 from "./assets/revotech-goldjpg_14-10-2020_14-21-59.jpg";
import img4 from "./assets/revotechgoldpng_27-10-2020_11-26-33.png";
import img5 from "./assets/revotechjpg_29-01-2021_18-11-45.jpg";
import img6 from "./assets/revotechpng_27-10-2020_11-25-29.png";
import img7 from "./assets/yenisafir76png_01-06-2022_11-49-10.png";
import img8 from "./assets/yenisafir-76png-01-06-2022-11-52-13png_12-03-2024_14-38-38.png";

export default function PencereVeKapı({ heading }) {
  return (
    <>
      <SEO
        title="Pencere ve Kapı Sistemleri | Winsa"
        description="Winsa pencere ve kapı sistemleri. Dorado 76, Revotech Gold, Revotech, Safir 76. Yüksek yalıtım ve estetik tasarım."
        keywords="pvc pencere, pvc kapı, dorado 76, revotech, safir 76, winsa pencere, ankara pencere"
      />
      <SistemComponent title={title} menuItem={menuItem} heading={heading} />
    </>
  );
}
const title = ["Pencere Ve Kapı", "Sistemleri"];

const menuItem = [
  {
    imgSource: img1,
    imgDesSource: img2,
    imgDesc: "Yalıtımın En Estetik Hali",
    title: "gold",
    path: "/urunler/pencere-ve-kapi-sistemleri/dorado-76",
  },
  {
    imgSource: img3,
    imgDesSource: img4,
    imgDesc: "Daha Fazla Yalıtım",
    title: "gold",
    path: "/urunler/pencere-ve-kapi-sistemleri/revotech-gold",
  },
  {
    imgSource: img5,
    imgDesSource: img6,
    imgDesc: "Daha Fazla Rüzgar Dayanımı",
    title: "gold",
    path: "/urunler/pencere-ve-kapi-sistemleri/revotech",
  },
  {
    imgSource: img7,
    imgDesSource: img8,
    imgDesc: "Sürdürülebilir bir gelecek",
    title: "gold",
    path: "/urunler/pencere-ve-kapi-sistemleri/safir-76",
  },
];
