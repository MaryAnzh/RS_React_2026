import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { useShopStore } from "~state";
import { BasketPage } from "./BasketPage";

const product = {
  id: 1,
  title: "Updated product",
  description: "Updated description",
  price: 10,
  category: "test",
  image: "https://example.com/image.png",
  rating: { rate: 4, count: 1 },
  stock: 2,
};

afterEach(() => {
  cleanup();
  useShopStore.setState({
    items: {},
    cartNotices: {},
    products: [],
    productsStatus: "idle",
    productsError: null,
  });
  localStorage.removeItem("shop-cart");
});

describe("BasketPage reconciliation", () => {
  it("shows updated product details and notices", () => {
    useShopStore.setState({
      productsStatus: "success",
      products: [product],
      items: { 1: { product, quantity: 2 } },
      cartNotices: {
        1: {
          unavailable: false,
          quantityChanged: true,
          titleChanged: true,
          descriptionChanged: true,
          priceChanged: true,
        },
      },
    });
    render(<BasketPage />);

    expect(
      screen.getByText("Available quantity changed. You can order 2 items."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("The product name has changed."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("The product description has changed."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("The product price has changed."),
    ).toBeInTheDocument();
  });
});

describe("BasketPage error handling", () => {
  it("disables cart operations when the catalog cannot be loaded", () => {
    useShopStore.setState({
      productsStatus: "error",
      productsError: "Network error",
      items: { 1: { product, quantity: 1 } },
      cartNotices: {},
    });
    render(<BasketPage />);

    expect(screen.getByRole("alert")).toHaveTextContent("Network error");
    expect(
      screen.getByRole("button", { name: "Increase quantity" }),
    ).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Decrease quantity" }),
    ).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Remove from cart" }),
    ).toBeDisabled();
    expect(screen.getByRole("button", { name: "Try again" })).toBeEnabled();
  });
});
