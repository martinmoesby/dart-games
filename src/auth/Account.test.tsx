import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Account } from "./Account";
import * as client from "./api";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("registers an account and then signs in", async () => {
  const api = vi.spyOn(client, "api").mockResolvedValueOnce({ id: "1", email: "a@example.com" }).mockResolvedValueOnce({ id: "1", email: "a@example.com" });
  const setUser = vi.fn();
  render(<Account user={null} setUser={setUser} />);
  fireEvent.click(screen.getByRole("button", { name: "Create an account" }));
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "a@example.com" } });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: "Password1!" } });
  fireEvent.click(screen.getByRole("button", { name: /^Register$/ }));
  await screen.findByText("Account created. Please sign in.");
  expect(api).toHaveBeenCalledWith("/account/register", "POST", { email: "a@example.com", password: "Password1!" });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: "Password1!" } });
  fireEvent.click(screen.getByRole("button", { name: /^Login$/ }));
  await waitFor(() => expect(setUser).toHaveBeenCalledWith({ id: "1", email: "a@example.com" }));
});

test("displays login failures", async () => {
  vi.spyOn(client, "api").mockRejectedValue(new Error("Invalid credentials"));
  render(<Account user={null} setUser={vi.fn()} />);
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "a@example.com" } });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: "wrong" } });
  fireEvent.click(screen.getByRole("button", { name: /^Login$/ }));
  expect((await screen.findByRole("alert")).textContent).toContain("Invalid credentials");
});
