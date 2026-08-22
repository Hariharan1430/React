import { fireEvent, render, screen } from "@testing-library/react";
import Header from "../components/Header";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import appstore from "../utils/appstore";

test("should test the header rendering", () => {
  render(
    <BrowserRouter>
      <Provider store={appstore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const testele = screen.getByRole("button",{name:"Login"});
  fireEvent.click(testele)
  const testele1=screen.getByRole("button",{name:"Logout"})

  expect(testele1).toBeInTheDocument();
});

it("should test the text on the cart", () => {
  render(
    <BrowserRouter>
      <Provider store={appstore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const name1 = screen.getByText(/Cart/i);

  expect(name1).toBeInTheDocument();
});