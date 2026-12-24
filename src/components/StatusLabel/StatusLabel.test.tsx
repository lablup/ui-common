import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { StatusLabel } from "./StatusLabel";

describe("StatusLabel", () => {
  it("shows the status in words and reads it once", () => {
    render(<StatusLabel variant="success" label="Running" />);
    expect(screen.getByText("Running")).toBeVisible();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it.each([
    ["success", "success"],
    ["warning", "warning"],
    ["error", "error"],
    ["accent", "info"],
    ["neutral", "neutral"],
  ] as const)("colours the dot %s and the badge %s", (variant, badge) => {
    const { container } = render(
      <StatusLabel variant={variant} label="Status" isPulsing />,
    );
    expect(container.querySelector(".astryx-status-dot")).toHaveAttribute(
      "data-variant",
      variant,
    );
    expect(container.querySelector(".astryx-badge")).toHaveAttribute(
      "data-variant",
      badge,
    );
  });

  it("leaves the dot out with hasDot={false}", () => {
    const { container } = render(
      <StatusLabel variant="success" label="Running" hasDot={false} />,
    );
    expect(container.querySelector(".astryx-status-dot")).toBeNull();
  });

  it("passes attributes to the root", () => {
    render(
      <StatusLabel
        variant="neutral"
        label="Idle"
        className="extra"
        data-testid="status"
      />,
    );
    expect(screen.getByTestId("status")).toHaveClass("astryx-badge", "extra");
  });
});
