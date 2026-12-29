import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

test("renders the home page brand headline", () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(
    screen.getByRole("heading", { level: 1, name: /ankara’da pvc pencere ve kapı üreticisi/i })
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ücretsiz Keşif İste" })).toHaveAttribute("href", "/perakende#teklif-formu");
  expect(screen.getByRole("link", { name: "0312 395 56 03" })).toHaveAttribute("href", "tel:+903123955603");
});
