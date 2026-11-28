// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { courses } from "../../features/courses/catalog";
import CoursesPage from "../CoursesPage";

afterEach(cleanup);

const count = () =>
  Number(document.querySelector(".results-bar strong").textContent);
const cards = () => document.querySelectorAll(".resource-card").length;

describe("CoursesPage", () => {
  it("shows six courses until expanded", async () => {
    render(<CoursesPage />);
    expect(count()).toBe(courses.length);
    expect(cards()).toBe(6);
    await userEvent.click(
      screen.getByRole("button", { name: `Show all ${courses.length}` }),
    );
    expect(cards()).toBe(courses.length);
    await userEvent.click(screen.getByRole("button", { name: "Show fewer" }));
    expect(cards()).toBe(6);
  });

  it("filters, shows the empty state, and resets", async () => {
    render(<CoursesPage />);
    expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull();
    await userEvent.selectOptions(
      screen.getByLabelText("Access"),
      "Completely free",
    );
    expect(count()).toBeLessThan(courses.length);
    await userEvent.type(screen.getByRole("searchbox"), "zzzz-no-match");
    expect(screen.getByText("Nothing matched.")).toBeTruthy();
    await userEvent.click(
      screen.getByRole("button", { name: "Reset filters" }),
    );
    expect(count()).toBe(courses.length);
    expect(screen.getByLabelText("Access")).toHaveValue("All access");
    expect(screen.getByRole("searchbox")).toHaveValue("");
  });
});
