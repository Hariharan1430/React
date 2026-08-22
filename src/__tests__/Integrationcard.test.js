import { render, act } from "@testing-library/react";
import { Provider } from "react-redux";
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router-dom";

import RestaurantCard from "../components/ResturantCard";
import appstore from "../utils/appstore";
import MOCK_DATA from "../Mock_data/integrationmock.json";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(MOCK_DATA),
  })
);

test("should render restaurant menu after API call", async () => {
  await act(async () => {
    render(
      <BrowserRouter>
        <Provider store={appstore}>
          <RestaurantCard />
        </Provider>
      </BrowserRouter>
    );
  });
});