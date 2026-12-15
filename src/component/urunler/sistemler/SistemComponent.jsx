import React from "react";
import { Box, Grid2 as Grid } from "@mui/material";
import "./sistemComponent.css";

export default function SistemComponent({ title, menuItem, heading = "h2" }) {
  const Heading = heading;

  return (
    <div className="sistem-component">
      <Heading className="sistem-title">
        {title[0]} <span className="highlight">{title[1]}</span>
      </Heading>
      
      <Grid container spacing={3}>
        {menuItem.map((item, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
            <Box
              component="a"
              href={item.path}
              className="sistem-card"
              sx={{ display: "block", color: "inherit", textDecoration: "none" }}
            >
              <div className="sistem-card-image">
                <img
                  src={item.imgSource}
                  alt={item.title}
                  className="product-image"
                />
              </div>
              <div className="sistem-card-content">
                {item.imgDesSource && (
                  <img
                    src={item.imgDesSource}
                    alt={item.title}
                    className="product-logo"
                  />
                )}
                {item.imgDesc && (
                  <p className="product-description">{item.imgDesc}</p>
                )}
              </div>
            </Box>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
