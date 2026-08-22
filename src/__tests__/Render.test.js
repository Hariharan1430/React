import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Cart from "../components/Cart";
import EnhanceComponent from "../components/EnhanceComponent";
import mockdata from "../Mock_data/mockdata.json";

test("should render the restaurant name", () => {
  render(<Cart givingdata={mockdata} />);

  expect(screen.getByText("Pizza Paradise")).toBeInTheDocument();
});

test("should render Veg label for enhanced component", () => {
  const VegCart = EnhanceComponent(Cart);

  render(<VegCart givingdata={mockdata} />);

  expect(screen.getByText("Veg")).toBeInTheDocument();
});