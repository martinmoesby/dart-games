import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import * as client from "../../auth/api";
import { Clubs } from "./Clubs";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("creates a club and prevents creating another after ownership is loaded", async () => {
  const club = { id: "club", name: "Darts", ownerId: "user", members: [] };
  const api = vi.spyOn(client, "api").mockResolvedValueOnce([]).mockResolvedValueOnce(club).mockResolvedValueOnce([club]);
  render(<Clubs user={{ id: "user", email: "a@example.com" }} />);
  await screen.findByText("You are not a member of any clubs.");
  fireEvent.change(screen.getByLabelText("New club name"), { target: { value: "Darts" } });
  fireEvent.click(screen.getByRole("button", { name: "Create club" }));
  await screen.findByRole("heading", { name: "Darts" });
  await waitFor(() => expect(screen.queryByRole("button", { name: "Create club" })).toBeNull());
  expect(api).toHaveBeenCalledWith("/clubs", "POST", { name: "Darts" });
});
