import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SITE_COPY } from "@/content/site-content";

import { Families, Gifts, Reception, RsvpHero } from "./sections";
import { SiteHeader } from "./site-header";

describe("page sections", () => {
  it("puts RSVP first, with a link to the other language", () => {
    render(<RsvpHero language="en" copy={SITE_COPY.en} daysLeftToReply={246} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Peyton & Liane");
    expect(screen.getByRole("heading", { level: 2, name: "Please RSVP" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "RSVP now" })).toBeInTheDocument();
    expect(screen.getByText("246 days left to reply")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Xem bằng tiếng Việt" })).toHaveAttribute("href", "/lang/vi");
  });

  it("marks the current language in the header switch", () => {
    render(<SiteHeader language="vi" copy={SITE_COPY.vi} />);
    expect(screen.getByRole("link", { name: "Tiếng Việt" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/lang/en");
    expect(screen.getByRole("button", { name: "Xác nhận" })).toBeInTheDocument();
  });

  it("shows parents with Ông/Bà in Vietnamese", () => {
    render(<Families copy={SITE_COPY.vi} />);
    expect(screen.getByText("Nhà Trai")).toBeInTheDocument();
    expect(screen.getByText(/Ông Chánh Nguyễn/)).toBeInTheDocument();
    expect(screen.getByText(/Bà NhưHiền Nguyễn/)).toBeInTheDocument();
  });

  it("lists the evening schedule and the calendar link", () => {
    render(<Reception copy={SITE_COPY.en} daysToGo={311} calendarHref="/calendar.ics" />);
    expect(screen.getByText("Arrival, cocktail hour & photos with the couple")).toBeInTheDocument();
    expect(screen.getByText("7:00 PM")).toBeInTheDocument();
    expect(screen.getByText("Dinner is served")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Add to calendar" })).toHaveAttribute("href", "/calendar.ics");
    expect(screen.getByRole("link", { name: "Google Maps" })).toHaveAttribute(
      "href",
      expect.stringContaining("2255+Pleasant+Hill"),
    );
  });

  it("asks for monetary gifts and mentions the card box", () => {
    render(<Gifts copy={SITE_COPY.vi} />);
    expect(screen.getByText(/phong bì\./)).toBeInTheDocument();
    expect(screen.getByText("Sẽ có hộp đựng phong bì tại tiệc cưới.")).toBeInTheDocument();
  });
});
