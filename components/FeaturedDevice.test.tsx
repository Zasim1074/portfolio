import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FeaturedDevice } from "@/components/FeaturedDevice";

describe("FeaturedDevice", () => {
  it("renders only homepage projects with sequential counters", () => {
    render(<FeaturedDevice />);
    expect(screen.getAllByRole("article")).toHaveLength(5);
    expect(screen.queryByText("Hotel Sanwariya")).not.toBeInTheDocument();
    expect(screen.queryByText("ServicePulse")).not.toBeInTheDocument();
    expect(screen.getByText("5 / 5")).toBeInTheDocument();
  });
});
