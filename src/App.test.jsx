import { render, screen } from "@testing-library/react";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

test("renders navbar and routes elements test cse 1", () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  const text = screen.getByText(/MyAppq/i);
  const routes = screen.getByText(/Home Page/i);
  expect(text).toBeInTheDocument();
  expect(routes).toBeInTheDocument();
});

test("renders navbar and routes elements case 2", () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  const text = screen.getByText(/MyApp/i);
  const routes = screen.getByText(/Home Page/i);
  expect(text).toBeInTheDocument();
  expect(routes).toBeInTheDocument();
});

test("App matches snapshot", () => {
  const { asFragment } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  expect(asFragment()).toMatchSnapshot();
});
