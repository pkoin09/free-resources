// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import JobsPage from "../JobsPage";

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

const sourceTitle = () =>
  screen.getByRole("heading", { level: 3, name: /·|Search for/ });
const sourceNames = () =>
  within(document.querySelector(".source-list"))
    .getAllByRole("heading", { level: 4 })
    .map((heading) => heading.textContent);

describe("JobsPage", () => {
  it("starts on Work now with its ten sources", () => {
    render(<JobsPage />);
    expect(sourceTitle()).toHaveTextContent("Work now · 10 starting points");
    expect(screen.getByRole("button", { name: /Work now/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(sourceNames()).toHaveLength(10);
    expect(
      screen.getByText(/10 results · Reviewed November 2026/),
    ).toBeInTheDocument();
  });

  it("switches the source list when a path is chosen", async () => {
    render(<JobsPage />);
    await userEvent.click(screen.getByRole("button", { name: /Full-time/ }));
    expect(sourceTitle()).toHaveTextContent("Full-time · 10 starting points");
    expect(sourceNames()[0]).toBe("City of San Jose Careers");
    expect(screen.getByRole("button", { name: /Work now/ })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("builds outbound searches from the keyword and filters, then clears back", async () => {
    render(<JobsPage />);
    await userEvent.click(screen.getByRole("button", { name: /Temporary/ }));
    await userEvent.type(screen.getByRole("searchbox"), "cook");
    expect(sourceTitle()).toHaveTextContent("Search for “cook”");
    expect(
      screen.queryByRole("group", { name: "Choose a job search path" }),
    ).toBeNull();
    expect(sourceNames()).toEqual([
      "CalJOBS",
      "Indeed",
      "LinkedIn Jobs",
      "ZipRecruiter",
      "Google Jobs search",
    ]);

    await userEvent.selectOptions(
      screen.getByLabelText("Search area"),
      "Oakland, CA",
    );
    await userEvent.selectOptions(screen.getByLabelText("Posted date"), "1");
    expect(
      screen.getByRole("link", { name: "Search Indeed in a new tab" }),
    ).toHaveAttribute(
      "href",
      "https://www.indeed.com/jobs?q=cook&l=Oakland%2C+CA&fromage=1",
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Clear job search" }),
    );
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("searchbox")).toHaveFocus();
    expect(sourceTitle()).toHaveTextContent("Temporary · 10 starting points");
    expect(
      screen.queryByRole("button", { name: "Clear job search" }),
    ).toBeNull();
  });

  it("opens the path or search given in the URL and keeps the URL in sync", async () => {
    window.history.replaceState(null, "", "/jobs/?path=skilled-trade");
    render(<JobsPage />);
    expect(sourceTitle()).toHaveTextContent(
      "Skilled / Trade · 10 starting points",
    );

    await userEvent.type(screen.getByRole("searchbox"), "cook");
    await userEvent.selectOptions(
      screen.getByLabelText("Search area"),
      "Oakland, CA",
    );
    const params = new URLSearchParams(window.location.search);
    expect(params.get("q")).toBe("cook");
    expect(params.get("area")).toBe("Oakland, CA");
    expect(params.has("days")).toBe(false); // defaults stay out of the URL

    await userEvent.click(
      screen.getByRole("button", { name: "Clear job search" }),
    );
    expect(window.location.search).toBe(
      "?path=skilled-trade&area=Oakland%2C+CA",
    );
  });

  it("ignores unknown URL values", () => {
    window.history.replaceState(
      null,
      "",
      "/jobs/?path=nope&days=999&area=Mars",
    );
    render(<JobsPage />);
    expect(sourceTitle()).toHaveTextContent("Work now · 10 starting points");
    expect(screen.getByLabelText("Posted date")).toHaveValue("7");
    expect(screen.getByLabelText("Search area")).toHaveValue(
      "San Francisco Bay Area",
    );
  });
});
