import React from "react";
import SistemComponent from "./SistemComponent";
import img1 from "./assets/panjur/winstor.png";
import img2 from "./assets/panjur/winstor1.png";
import img3 from "./assets/panjur/winkepenk.png";
import img4 from "./assets/panjur/winkepenk1.png";

export default function PanjurVeKepenk({ heading }) {
  return (
    <>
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
