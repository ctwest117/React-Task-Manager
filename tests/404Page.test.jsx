// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { Router } from "../src/router/Router";

describe("Testing 404 Page", () => {
  it("Putting incorrect words should result with the 404 page", async () => {
    render(
      <MemoryRouter initialEntries={["/does-not-exist"]}>
        <Router />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });
});
