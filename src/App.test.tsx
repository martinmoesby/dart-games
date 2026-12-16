import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

afterEach(() => {
  cleanup();
});

test.each([
  ["/", "Dart Games"],
  ["/game501", "501"],
  ["/bermuda", "Skovhugger"],
  ["/training/131", "Training game 131"],
])("renders the existing route %s", (path, heading) => {
  window.history.pushState({}, "", path);
  render(<App />);

  expect(screen.getByText(heading, { selector: "h1, p, span" })).toBeTruthy();
});

test("starts a 501 game and records a score", () => {
  window.history.pushState({}, "", "/game501");
  render(<App />);

  const [first, second] = screen.getAllByLabelText("Navn");
  fireEvent.change(first, { target: { value: "Alice" } });
  fireEvent.keyPress(first, { key: "Enter", charCode: 13 });
  fireEvent.change(second, { target: { value: "Bob" } });
  fireEvent.keyPress(second, { key: "Enter", charCode: 13 });
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));

  const score = screen.getByPlaceholderText("Alice's score ?");
  fireEvent.change(score, { target: { value: "60" } });
  fireEvent.keyPress(score, { key: "Enter", charCode: 13 });

  expect(screen.getByText("441", { selector: ".text-center.text-light" })).toBeTruthy();
  expect(screen.getByPlaceholderText("Bob's score ?")).toBeTruthy();
});
