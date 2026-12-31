import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SITE_COPY } from "@/content/site-content";

import { RsvpButton } from "./rsvp-button";
import { RsvpDialog } from "./rsvp-dialog";

function renderForm(language: "en" | "vi" = "en") {
  render(
    <>
      <RsvpButton className="">Open RSVP</RsvpButton>
      <RsvpDialog language={language} copy={SITE_COPY[language].form} />
    </>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("RsvpDialog", () => {
  it("opens from an RSVP button", async () => {
    const user = userEvent.setup();
    renderForm();
    const dialog = document.getElementById("rsvp-dialog") as HTMLDialogElement;
    expect(dialog.open).toBe(false);
    await user.click(screen.getByRole("button", { name: "Open RSVP" }));
    expect(dialog.open).toBe(true);
  });

  it("tells guests up front that one reply covers their whole party", () => {
    renderForm();
    expect(screen.getByText(/One reply covers everyone in your party/)).toBeInTheDocument();
  });

  it("asks for a name and an answer before sending", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    renderForm();
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));
    expect(screen.getByRole("alert", { hidden: true })).toHaveTextContent(
      "Please add your name and let us know if you can come.",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("collects each guest's first and last name and sends the reply", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    renderForm();

    await user.type(screen.getByRole("textbox", { name: "First name", hidden: true }), "Lan");
    await user.type(screen.getByRole("textbox", { name: "Last name", hidden: true }), "Tran");
    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    await user.click(screen.getByRole("button", { name: "More guests", hidden: true }));
    await user.click(screen.getByRole("button", { name: "More guests", hidden: true }));

    const guest2 = screen.getByRole("group", { name: "Guest 2", hidden: true });
    await user.type(within(guest2).getByRole("textbox", { name: "Guest 2 – First name", hidden: true }), "Minh");
    await user.type(within(guest2).getByRole("textbox", { name: "Guest 2 – Last name", hidden: true }), "Tran");
    expect(screen.getByRole("group", { name: "Guest 3", hidden: true })).toBeInTheDocument();
    expect(screen.getByText("How many people in your party?")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/api/rsvp");
    expect(JSON.parse(init.body as string)).toMatchObject({
      language: "en",
      firstName: "Lan",
      lastName: "Tran",
      attending: "yes",
      partySize: 3,
      guests: [
        { firstName: "Minh", lastName: "Tran" },
        { firstName: "", lastName: "" },
      ],
    });
    expect(await screen.findByRole("status", { hidden: true })).toHaveTextContent("Thank you!");
  });

  it("removes guest rows when the count goes down, and sends no guests when declining", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    renderForm();

    await user.type(screen.getByRole("textbox", { name: "First name", hidden: true }), "Bo");
    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    await user.click(screen.getByRole("button", { name: "More guests", hidden: true }));
    expect(screen.getByRole("group", { name: "Guest 2", hidden: true })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Fewer guests", hidden: true }));
    expect(screen.queryByRole("group", { name: "Guest 2", hidden: true })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Regretfully declines", hidden: true }));
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string)).toMatchObject({ attending: "no", partySize: 0, guests: [] });
    expect(await screen.findByRole("status", { hidden: true })).toHaveTextContent("Thank you for letting us know");
  });

  it("keeps the answers and shows an error when sending fails", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 502 })));
    renderForm();
    await user.type(screen.getByRole("textbox", { name: "First name", hidden: true }), "Lan");
    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));
    expect(await screen.findByRole("alert", { hidden: true })).toHaveTextContent("didn’t go through");
    expect(screen.getByRole("textbox", { name: "First name", hidden: true })).toHaveValue("Lan");
  });

  it("shows the family name box first in Vietnamese", () => {
    renderForm("vi");
    const nameGroup = screen.getByRole("group", { name: "Họ và tên của quý khách", hidden: true });
    const boxes = within(nameGroup).getAllByRole("textbox", { hidden: true });
    expect(boxes.map((b) => b.getAttribute("aria-label"))).toEqual(["Họ", "Tên"]);
    expect(boxes[0]).toHaveAttribute("name", "lastName");
  });
});
