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

const ok = () => vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
const sentBody = (fetchMock: ReturnType<typeof vi.fn>) =>
  JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);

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

  it("asks yes or no first, before any names", () => {
    renderForm();
    expect(screen.getByText(/One person can RSVP for the whole family/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Joyfully accepts", hidden: true })).toBeInTheDocument();
    expect(screen.queryByRole("textbox", { name: "First name", hidden: true })).not.toBeInTheDocument();
    expect(screen.queryByText("How many people in your family are coming?")).not.toBeInTheDocument();
  });

  it("asks for an answer and a name before sending", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    renderForm();
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));
    expect(screen.getByRole("alert", { hidden: true })).toHaveTextContent(
      "Please let us know if you can come and add your name.",
    );
    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));
    expect(screen.getByRole("alert", { hidden: true })).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("shows one name row per person in the party and sends them all", async () => {
    const user = userEvent.setup();
    const fetchMock = ok();
    vi.stubGlobal("fetch", fetchMock);
    renderForm();

    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    expect(screen.getByText("How many people in your family are coming?")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Liane’s family and friends", hidden: true }));
    expect(screen.getByRole("group", { name: "Your name", hidden: true })).toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Guest 2", hidden: true })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "More guests", hidden: true }));
    await user.click(screen.getByRole("button", { name: "More guests", hidden: true }));
    expect(screen.getByRole("group", { name: "Guest 2", hidden: true })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Guest 3", hidden: true })).toBeInTheDocument();

    await user.type(screen.getByRole("textbox", { name: "First name", hidden: true }), "Lan");
    await user.type(screen.getByRole("textbox", { name: "Last name", hidden: true }), "Tran");
    const guest2 = screen.getByRole("group", { name: "Guest 2", hidden: true });
    await user.type(within(guest2).getByRole("textbox", { name: "Guest 2 – First name", hidden: true }), "Minh");
    await user.type(within(guest2).getByRole("textbox", { name: "Guest 2 – Last name", hidden: true }), "Tran");
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect((fetchMock.mock.calls[0] as unknown as [string])[0]).toBe("/api/rsvp");
    expect(sentBody(fetchMock)).toMatchObject({
      language: "en",
      firstName: "Lan",
      lastName: "Tran",
      attending: "yes",
      side: "liane",
      partySize: 3,
      guests: [
        { firstName: "Minh", lastName: "Tran" },
        { firstName: "", lastName: "" },
      ],
    });
    expect(await screen.findByRole("status", { hidden: true })).toHaveTextContent("Thank you!");
  });

  it("asks whose guest they are when accepting, with just the two families", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    renderForm();
    expect(screen.queryByText("Whose guest are you?")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    const sideGroup = screen.getByRole("group", { name: "Whose guest are you?", hidden: true });
    expect(within(sideGroup).getAllByRole("button", { hidden: true }).map((b) => b.textContent)).toEqual([
      "Peyton’s family and friends",
      "Liane’s family and friends",
    ]);

    await user.type(screen.getByRole("textbox", { name: "First name", hidden: true }), "Lan");
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));
    expect(screen.getByRole("alert", { hidden: true })).toHaveTextContent("Please let us know whose guest you are.");
    expect(fetchMock).not.toHaveBeenCalled();

    await user.click(within(sideGroup).getByRole("button", { name: "Peyton’s family and friends", hidden: true }));
    expect(within(sideGroup).getByRole("button", { name: "Peyton’s family and friends", hidden: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.queryByRole("alert", { hidden: true })).not.toBeInTheDocument();
  });

  it("removes name rows when the count goes down", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    await user.click(screen.getByRole("button", { name: "More guests", hidden: true }));
    expect(screen.getByRole("group", { name: "Guest 2", hidden: true })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Fewer guests", hidden: true }));
    expect(screen.queryByRole("group", { name: "Guest 2", hidden: true })).not.toBeInTheDocument();
  });

  it("asks only for the replier's name when declining", async () => {
    const user = userEvent.setup();
    const fetchMock = ok();
    vi.stubGlobal("fetch", fetchMock);
    renderForm();

    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    await user.click(screen.getByRole("button", { name: "More guests", hidden: true }));
    await user.click(screen.getByRole("button", { name: "Regretfully declines", hidden: true }));
    expect(screen.queryByText("How many people in your family are coming?")).not.toBeInTheDocument();
    expect(screen.queryByText("Whose guest are you?")).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Guest 2", hidden: true })).not.toBeInTheDocument();

    await user.type(screen.getByRole("textbox", { name: "First name", hidden: true }), "Bo");
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));
    expect(sentBody(fetchMock)).toMatchObject({ firstName: "Bo", attending: "no", side: "", partySize: 0, guests: [] });
    expect(await screen.findByRole("status", { hidden: true })).toHaveTextContent("Thank you for letting us know");
  });

  it("keeps the answers and shows an error when sending fails", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 502 })));
    renderForm();
    await user.click(screen.getByRole("button", { name: "Joyfully accepts", hidden: true }));
    await user.click(screen.getByRole("button", { name: "Peyton’s family and friends", hidden: true }));
    await user.type(screen.getByRole("textbox", { name: "First name", hidden: true }), "Lan");
    await user.click(screen.getByRole("button", { name: "Send RSVP", hidden: true }));
    expect(await screen.findByRole("alert", { hidden: true })).toHaveTextContent("didn’t go through");
    expect(screen.getByRole("textbox", { name: "First name", hidden: true })).toHaveValue("Lan");
  });

  it("shows the family name box first in Vietnamese", async () => {
    const user = userEvent.setup();
    renderForm("vi");
    await user.click(screen.getByRole("button", { name: "Rất vui được đến dự", hidden: true }));
    const nameGroup = screen.getByRole("group", { name: "Họ và tên của quý khách", hidden: true });
    const boxes = within(nameGroup).getAllByRole("textbox", { hidden: true });
    expect(boxes.map((b) => b.getAttribute("aria-label"))).toEqual(["Họ", "Tên"]);
    expect(boxes[0]).toHaveAttribute("name", "lastName");
  });
});
