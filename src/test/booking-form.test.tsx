import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BookingForm } from "@/components/booking-form";
import { getBookingMinimumDate } from "@/lib/booking";

describe("guided WhatsApp quote form", () => {
  afterEach(() => vi.restoreAllMocks());

  it("asks one question at a time, validates each step, and opens a WhatsApp draft", async () => {
    const openWindow = vi.spyOn(window, "open").mockReturnValue({ opener: null } as WindowProxy);
    render(<BookingForm />);

    expect(screen.getByText("What should we call you?")).toBeInTheDocument();
    expect(screen.queryByLabelText("Phone number")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(await screen.findByText("Enter your name.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Sam Test" } });
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(await screen.findByText("What number can we reach you on?")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "076 123 4567" } });
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(await screen.findByText("What do you need help with?")).toBeInTheDocument();

    fireEvent.pointerDown(screen.getByRole("combobox"), { button: 0, ctrlKey: false, pointerType: "mouse" });
    fireEvent.click(await screen.findByRole("option", { name: "Storm-water services" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(await screen.findByText("When would you like to get started?")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Preferred date"), { target: { value: getBookingMinimumDate() } });
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(await screen.findByText("Anything else we should know?")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Project details (optional)"), { target: { value: "Drainage assessment" } });
    fireEvent.click(screen.getByRole("button", { name: "Continue in WhatsApp" }));

    await waitFor(() => expect(openWindow).toHaveBeenCalledOnce());
    const openedUrl = openWindow.mock.calls[0]?.[0];
    expect(typeof openedUrl).toBe("string");
    if (typeof openedUrl !== "string") throw new Error("WhatsApp draft did not open with a URL.");
    const draft = new URL(openedUrl);
    expect(draft.origin + draft.pathname).toBe("https://wa.me/27766889366");
    expect(draft.searchParams.get("text")).toContain("Project details: Drainage assessment");
  });
});