import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

test("renders the home page brand headline", () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(
    screen.getByRole("heading", { level: 1, name: /ankara’da pvc pencere ve cam balkon/i })
  ).toBeInTheDocument();
});
