import React from "react";
import { Link } from "react-router-dom";
import logo from "./ozpen-pvc-dark-logo.png";
import "./Footer.css";
import urunler from "./urunData"; // Ürün verilerini içe aktar

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer-inner">
      <img src={logo} alt="Özpen" className="site-footer-logo" />
      <div className="site-footer-grid">
        {urunler.map((kategori) => (
          <nav key={kategori.title} aria-label={kategori.title}>
            <h2 className="site-footer-title">{kategori.title}</h2>
            <ul className="site-footer-list">
              {kategori.links.map((link) => (
                <li key={link.path}>
                  <Link to={`/${link.path}`} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>

    <div className="site-footer-bottom">
      <span>© {new Date().getFullYear()} Başkent Özpen PVC. Tüm hakları saklıdır.</span>
      <span className="site-footer-legal">
        <Link to="/gizlilik" className="footer-link">Gizlilik</Link>
        {/* Measurement bileşeni data-consent-open tıklamasını dinleyip tercih penceresini açar */}
        <a href="#cerez-tercihleri" className="footer-link" data-consent-open>
          Çerez Ayarları
        </a>
      </span>
    </div>
  </footer>
);

export default Footer;
