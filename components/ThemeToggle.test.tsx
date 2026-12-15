import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const setThemeMock = vi.hoisted(() => vi.fn());

vi.mock("next-themes", () => ({
  useTheme: () => ({ theme: "dark", setTheme: setThemeMock }),
}));

import { ThemeToggle } from "@/components/ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    setThemeMock.mockReset();
  });

  it("renders controls after hydration", async () => {
    render(<ThemeToggle />);
    expect(await screen.findByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });

  it("changes the selected theme", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);
    await user.click(await screen.findByRole("button", { name: "Switch to light mode" }));
    expect(setThemeMock).toHaveBeenCalledWith("light");
  });
});
