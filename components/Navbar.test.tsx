import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const usePathnameMock = vi.hoisted(() => vi.fn(() => "/"));

vi.mock("next/navigation", () => ({
  usePathname: usePathnameMock,
}));

import { Navbar } from "@/components/Navbar";

describe("Navbar", () => {
  beforeEach(() => {
    usePathnameMock.mockReturnValue("/");
  });

  it("renders the portrait brand and navigation links", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: /jaseem\s*-codes/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
    expect(screen.getByRole("link", { name: "Let's Connect" })).toHaveAttribute("href", "#contact");
  });

  it("opens and closes the mobile navigation", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Toggle navigation menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("mobile-navigation")).toBeInTheDocument();
    await user.click(screen.getAllByRole("link", { name: "About" }).at(-1)!);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("uses root-prefixed section links outside the homepage", () => {
    usePathnameMock.mockReturnValue("/work");
    render(<Navbar />);
    expect(screen.getAllByRole("link", { name: "Projects" })[0]).toHaveAttribute("href", "/#projects");
  });
});
