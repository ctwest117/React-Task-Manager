// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { Router } from "../src/router/Router";
import userEvent from "@testing-library/user-event";

describe("Testing Task creation, deletion and persistence", () => {
  const user = userEvent.setup();
  const renderHome = () =>
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Router />
      </MemoryRouter>,
    );

  const firstRender = renderHome();
  it("Creating a Task", async () => {
    const newBtn = screen.getByRole("link", { name: "New Task" });
    await user.click(newBtn);

    const title = screen.getByPlaceholderText("Buy groceries");
    const time = screen.getByLabelText("Due date");
    const priority = screen.getByLabelText("Priority");
    const submit = screen.getByRole("button", { name: "Create task" });

    await user.type(title, "Test-2");
    fireEvent.change(time, { target: { value: "2026-12-12" } });
    fireEvent.change(priority, { target: { value: "5" } });
    await user.click(submit);

    const dueSoon = screen.getByRole("region", { name: "Due soon" });
    expect(within(dueSoon).getByText("Test-2")).toBeInTheDocument();
  });

  firstRender.unmount();
  const secondRender = renderHome();
  it("Tests the persistance of the created task", async () => {
    const dueSoon = screen.getByRole("region", { name: "Due soon" });
    expect(within(dueSoon).getByText("Test-2")).toBeInTheDocument();
  });

  it("tests deleting tasks", async () => {
    const dueSoon = screen.getByRole("region", { name: "Due soon" });
    const delBtn = within(dueSoon).getByText("Delete");

    await user.click(delBtn);
    expect(delBtn).not.toBeInTheDocument();
  });

  secondRender.unmount();
  const thirdRender = renderHome();
  it("Tests the persistance of the deleted task", async () => {
    const dueSoon = screen.getByRole("region", { name: "Due soon" });
    expect(screen.queryByText("Test-2")).not.toBeInTheDocument();
  });

  // expect(screen.getByText(mockTask.title)).toBeInTheDocument();
});
