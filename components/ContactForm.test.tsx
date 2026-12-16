import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/ContactForm";

const validForm = {
  name: "Ava Lee",
  email: "ava@example.com",
  phone: "+91 9876543210",
  profileUrl: "https://example.com/ava",
  message: "I would like to discuss a full-stack project.",
};

function fillForm() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: validForm.name } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: validForm.email } });
  fireEvent.change(screen.getByLabelText("Mobile number"), { target: { value: validForm.phone } });
  fireEvent.change(screen.getByLabelText("LinkedIn or business profile (optional)"), { target: { value: validForm.profileUrl } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: validForm.message } });
}

describe("ContactForm", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("submits valid form data and resets the form", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ message: "Thanks! Your message has been submitted." }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);
    fillForm();

    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Thanks!"));
    expect(fetchMock).toHaveBeenCalledWith("/api/contact", expect.objectContaining({
      method: "POST",
      headers: { "Content-Type": "application/json" },
    }));
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      ...validForm,
      company_url: "",
    });
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("shows the API error message", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue({ message: "Please check your details." }),
    }));
    const user = userEvent.setup();
    render(<ContactForm />);
    fillForm();
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByRole("status")).toHaveTextContent("Please check your details.");
  });

  it("handles a network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const user = userEvent.setup();
    render(<ContactForm />);
    fillForm();
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByRole("status")).toHaveTextContent("Could not send");
  });

  it("allows submitting with phone number only when email is empty", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ message: "Thanks! Your message has been submitted." }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: validForm.name } });
    fireEvent.change(screen.getByLabelText("Mobile number"), { target: { value: validForm.phone } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: validForm.message } });

    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Thanks!"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("requires either email or mobile number before submitting", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: validForm.name } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: validForm.message } });

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByRole("status")).toHaveTextContent("Please provide an email address or mobile number.");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
