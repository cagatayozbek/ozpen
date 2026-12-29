import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  Menu,
  MenuItem,
  Collapse,
} from "@mui/material";
import {
  Menu as MenuIcon,
  KeyboardArrowDown,
  Phone,
  Instagram,
  Close,
  ArrowForward,
} from "@mui/icons-material";
import { PiGridFourLight, PiArrowsLeftRightLight, PiGarageLight, PiWrenchLight, PiBuildingsLight } from "react-icons/pi";
import { motion } from "framer-motion";
import "../../site/motion.js";
import logoDark from "./logo-siyah.png";
import logoLight from "./logo-beyaz.png";
import "./Header.css";
import { BUSINESS, QUOTE_PATH } from "../../site/routes";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const overlay = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
    setMobileSubmenuOpen(false);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileOpen(false);
    setMobileSubmenuOpen(false);
    handleMenuClose();
  };

  const isActivePath = (item) => {
    if (item.path === "/") {
      return location.pathname === "/";
    }

    if (item.submenu) {
      return (
        location.pathname === item.path ||
        item.submenu.some((subItem) => location.pathname.startsWith(subItem.path))
      );
    }

    return location.pathname.startsWith(item.path);
  };

  const menuItems = [
    { label: "Ana Sayfa", path: "/" },
    { label: "Kurumsal", path: "/kurumsal" },
    {
      label: "Ürünler",
      path: "/urunler",
      submenu: [
        {
          label: "Pencere ve Kapı Sistemleri",
          path: "/urunler/pencere-ve-kapi-sistemleri",
          icon: PiGridFourLight,
          description: "Winsa profilli PVC pencere ve kapılar",
        },
        {
          label: "Sürme Sistemleri",
          path: "/urunler/surme-sistemleri",
          icon: PiArrowsLeftRightLight,
          description: "Geniş açıklıklar için sürme doğramalar",
        },
        {
          label: "Kepenk ve Panjur Sistemleri",
          path: "/urunler/panjur-ve-kepenk-sistemleri",
          icon: PiGarageLight,
          description: "Güvenlik ve ısı yalıtımı için çözümler",
        },
        {
          label: "Donanım Sistemleri",
          path: "/urunler/donanim-sistemleri",
          icon: PiWrenchLight,
          description: "Açılım tipleri, kol ve menteşeler",
        },
        {
          label: "Cam Balkon Sistemleri",
          path: "/urunler/cam-balkon-sistemleri",
          icon: PiBuildingsLight,
          description: "Katlanır ve sürme cam balkon",
        },
      ],
    },
    { label: "İletişim", path: "/iletisim" },
    { label: "Referanslar", path: "/referanslar" },
  ];

  const drawer = (
    <Box className="mobile-drawer-panel">
      <Box className="mobile-drawer-header">
        <Box
          component="img"
          src={logoDark}
          alt="Başkent Özpen PVC"
          className="mobile-drawer-logo"
          onClick={() => handleNavigation("/")}
        />
        <IconButton
          onClick={handleDrawerToggle}
          aria-label="Menüyü kapat"
          className="mobile-drawer-close"
        >
          <Close fontSize="small" />
        </IconButton>
      </Box>

      <nav className="mobile-nav" aria-label="Mobil menü">
        <span className="mobile-nav-kicker">Menü</span>
        <ul className="mobile-nav-list">
          {menuItems.map((item) => {
            const active = isActivePath(item);
            const linkClass = active ? "mobile-nav-link mobile-nav-link-active" : "mobile-nav-link";

            if (!item.submenu) {
              return (
                <li key={item.label}>
                  <a href={item.path} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              );
            }

            return (
              <li key={item.label}>
                <button
                  type="button"
                  className={linkClass}
                  onClick={() => setMobileSubmenuOpen(!mobileSubmenuOpen)}
                  aria-expanded={mobileSubmenuOpen}
                  aria-controls="mobile-products-list"
                >
                  {item.label}
                  <KeyboardArrowDown
                    className={
                      mobileSubmenuOpen
                        ? "mobile-nav-chevron mobile-nav-chevron-open"
                        : "mobile-nav-chevron"
                    }
                  />
                </button>
                <Collapse in={mobileSubmenuOpen} timeout="auto" unmountOnExit>
                  <div id="mobile-products-list" className="mobile-products">
                    {item.submenu.map((subItem) => {
                      const Icon = subItem.icon;
                      const subActive = location.pathname.startsWith(subItem.path);
                      return (
                        <a
                          key={subItem.label}
                          href={subItem.path}
                          className={
                            subActive
                              ? "products-menu-item mobile-product products-menu-item-active"
                              : "products-menu-item mobile-product"
                          }
                        >
                          <span className="products-menu-icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <span className="products-menu-text">
                            <span className="products-menu-title">{subItem.label}</span>
                            <span className="products-menu-desc">{subItem.description}</span>
                          </span>
                        </a>
                      );
                    })}
                    <a href={item.path} className="mobile-products-all">
                      Tüm ürünleri incele
                      <ArrowForward fontSize="small" />
                    </a>
                  </div>
                </Collapse>
              </li>
            );
          })}
        </ul>
      </nav>

      <Box className="mobile-drawer-footer">
        <Button
          fullWidth
          component={Link}
          to={QUOTE_PATH}
          variant="contained"
          className="primary-cta"
          onClick={() => setMobileOpen(false)}
        >
          Ücretsiz Keşif
        </Button>
        <Box className="mobile-drawer-contact">
          <Button
            startIcon={<Phone />}
            href={`tel:${BUSINESS.phone}`}
            className="phone-link mobile-phone-link"
          >
            {BUSINESS.phoneDisplay}
          </Button>
          <IconButton
            href="https://www.instagram.com/baskentozpen_winsa/"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-icon"
            aria-label="Özpen PVC Instagram Hesabı"
          >
            <Instagram />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position={isHome ? "fixed" : "sticky"}
        elevation={0}
        className={[
          "site-header",
          scrolled && "site-header-scrolled",
          overlay && "site-header-overlay",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            className={scrolled ? "site-toolbar site-toolbar-compact" : "site-toolbar"}
          >
            {/* Logo */}
            <Box
              component={motion.a}
              href="/"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="brand-button"
              aria-label="Başkent Özpen PVC ana sayfa"
            >
              <img
                src={logoDark}
                alt="Başkent Özpen PVC"
                className="brand-logo brand-logo-dark"
              />
              <img
                src={logoLight}
                alt=""
                aria-hidden="true"
                className="brand-logo brand-logo-light"
              />
            </Box>

            {/* Desktop Menu */}
            <Box className="desktop-nav">
              {menuItems.map((item) => {
                const active = isActivePath(item);

                return item.submenu ? (
                  <Box key={item.label}>
                    <Button
                      id="products-menu-button"
                      onClick={handleMenuOpen}
                      endIcon={<KeyboardArrowDown />}
                      className={active ? "nav-link nav-link-active" : "nav-link"}
                      aria-controls={anchorEl ? "products-menu" : undefined}
                      aria-haspopup="true"
                      aria-expanded={anchorEl ? "true" : undefined}
                    >
                      {item.label}
                    </Button>
                    <Menu
                      id="products-menu"
                      anchorEl={anchorEl}
                      open={Boolean(anchorEl)}
                      onClose={handleMenuClose}
                      MenuListProps={{ "aria-labelledby": "products-menu-button" }}
                      PaperProps={{
                        className: "products-menu-paper",
                      }}
                      transformOrigin={{ horizontal: "center", vertical: "top" }}
                      anchorOrigin={{ horizontal: "center", vertical: "bottom" }}
                    >
                      <Box className="products-menu-head">
                        <span className="products-menu-kicker">Ürün Grupları</span>
                      </Box>
                      <Box className="products-menu-items">
                        {item.submenu.map((subItem) => {
                          const Icon = subItem.icon;
                          return (
                            <MenuItem
                              key={subItem.label}
                              component="a"
                              href={subItem.path}
                              className={
                                location.pathname.startsWith(subItem.path)
                                  ? "products-menu-item products-menu-item-active"
                                  : "products-menu-item"
                              }
                            >
                              <span className="products-menu-icon" aria-hidden="true">
                                <Icon />
                              </span>
                              <span className="products-menu-text">
                                <span className="products-menu-title">{subItem.label}</span>
                                <span className="products-menu-desc">{subItem.description}</span>
                              </span>
                              <ArrowForward fontSize="small" className="products-menu-arrow" />
                            </MenuItem>
                          );
                        })}
                      </Box>
                      <a href={item.path} className="products-menu-footer">
                        Tüm ürünleri incele
                        <ArrowForward fontSize="small" />
                      </a>
                    </Menu>
                  </Box>
                ) : (
                  <Button
                    key={item.label}
                    href={item.path}
                    className={active ? "nav-link nav-link-active" : "nav-link"}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Desktop Contact Info */}
            <Box className="desktop-actions">
              <Button
                component={Link}
                to={QUOTE_PATH}
                variant="contained"
                className="primary-cta"
              >
                Ücretsiz Keşif
              </Button>
              <Button
                startIcon={<Phone />}
                href={`tel:${BUSINESS.phone}`}
                className="phone-link"
              >
                {BUSINESS.phoneDisplay}
              </Button>
              <IconButton
                href="https://www.instagram.com/baskentozpen_winsa/"
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-icon"
                aria-label="Özpen PVC Instagram Hesabı"
              >
                <Instagram />
              </IconButton>
            </Box>

            <IconButton
              href={`tel:${BUSINESS.phone}`}
              className="mobile-call"
              aria-label={`Bizi arayın: ${BUSINESS.phoneDisplay}`}
              title={BUSINESS.phoneDisplay}
            >
              <Phone aria-hidden="true" />
            </IconButton>

            {/* Mobile Menu Button */}
            <IconButton
              className="mobile-menu-button"
              onClick={handleDrawerToggle}
              aria-label="Menüyü aç"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { width: { xs: "88vw", sm: 380 }, maxWidth: 400 },
          "& .MuiBackdrop-root": { backgroundColor: "rgba(17, 19, 24, 0.45)", backdropFilter: "blur(4px)" },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
