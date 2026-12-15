import React from "react";
import SistemComponent from "./SistemComponent";
import SEO from "../../SEO";
import img1 from "./assets/panjur/winstor.png";
import img2 from "./assets/panjur/winstor1.png";
import img3 from "./assets/panjur/winkepenk.png";
import img4 from "./assets/panjur/winkepenk1.png";

export default function PanjurVeKepenk({ heading }) {
  return (
    <>
      <SEO
        title="Panjur ve Kepenk Sistemleri | Winsa"
        description="Winsa panjur ve kepenk sistemleri. Winstor ve Winkepenk ile üstün yalıtım ve güvenlik. Motorlu ve manuel seçenekler."
        keywords="pvc panjur, pvc kepenk, winstor, winkepenk, motorlu panjur, güvenlik kepenk"
      />
      <SistemComponent title={title} menuItem={menuItem} heading={heading} />
    </>
  );
}
const title = ["Panjur ve Kepenk", "Sistemleri"];
const menuItem = [
  {
    imgSource: img1,
    imgDesSource: img2,
    imgDesc: "Üstün Yalıtım Kalitesi",
    title: "winstor",
    path: "/urunler/panjur-ve-kepenk-sistemleri/winstor",
  },
  {
    imgSource: img3,
    imgDesSource: img4,
    imgDesc: "Görsel Zenginlik",
    title: "winstor",
    path: "/urunler/panjur-ve-kepenk-sistemleri/winkepenk",
  },
];
