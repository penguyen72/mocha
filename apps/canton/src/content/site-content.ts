import type { Language } from "@/lib/language";

export const SITE_URL = "https://mocha-canton.vercel.app";

export const VENUE = {
  name: "Canton House",
  street: "2255 Pleasant Hill Road",
  city: "Duluth, Georgia",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Canton+House+2255+Pleasant+Hill+Rd+Duluth+GA",
  appleMapsUrl: "https://maps.apple.com/?q=Canton+House&address=2255+Pleasant+Hill+Rd,+Duluth,+GA",
} as const;

/** Guests arrive at 6:00 PM Eastern (EDT, UTC−4) on Saturday, November 6, 2027. */
export const EVENT_START = new Date("2027-11-06T18:00:00-04:00");
/** End time is a placeholder for calendar entries only; it is not shown on the page. */
export const EVENT_END = new Date("2027-11-06T23:00:00-04:00");
/** Replies are due by the end of September 1, 2027, Eastern time. */
export const RSVP_DEADLINE = new Date("2027-09-01T23:59:00-04:00");

export type ScheduleItem = { time: string; what: string };

export type RsvpFormCopy = {
  title: string;
  closeLabel: string;
  intro: string;
  nameLabel: string;
  firstName: string;
  lastName: string;
  /** Vietnamese names are written family name first, so the form shows that box first. */
  familyNameFirst: boolean;
  attendQuestion: string;
  yes: string;
  no: string;
  sideQuestion: string;
  sideHelp: string;
  sidePeyton: string;
  sideLiane: string;
  sideMissing: string;
  countLabel: string;
  countHelp: string;
  fewer: string;
  more: string;
  guest: string;
  contactLabel: string;
  contactPlaceholder: string;
  optional: string;
  messageLabel: string;
  missingFields: string;
  sendFailed: string;
  send: string;
  sending: string;
  deadline: string;
  yesTitle: string;
  yesText: string;
  noTitle: string;
  noText: string;
  back: string;
};

export type SiteCopy = {
  htmlTitle: string;
  monogramLabel: string;
  rsvpShort: string;
  languageGroup: string;
  switchTo: string;
  eyebrow: string;
  dateCaps: string;
  groom: string;
  bride: string;
  rsvpTitle: string;
  rsvpText: string;
  kidsNote: string;
  rsvpButton: string;
  daysLeftToReply: (days: number) => string;
  familiesTitle: string;
  familiesIntro: string;
  groomSide: string;
  brideSide: string;
  groomParents: [string, string];
  brideParents: [string, string];
  receptionTitle: string;
  whenLabel: string;
  whenDate: string;
  whenTime: string;
  daysToGo: (days: number) => string;
  addToCalendar: string;
  whereLabel: string;
  venueName: string;
  scheduleLabel: string;
  schedule: ScheduleItem[];
  attireTitle: string;
  attireKind: string;
  attireText: string;
  attireNo: string;
  attireAvoid: { name: string; color: string }[];
  giftsTitle: string;
  giftsLead: string;
  giftsText: string;
  cardBox: string;
  reminderTitle: string;
  closing: string;
  questions: string;
  footerDate: string;
  form: RsvpFormCopy;
};

const en: SiteCopy = {
  htmlTitle: "Peyton & Liane · Wedding Reception",
  monogramLabel: "Peyton and Liane, back to top",
  rsvpShort: "RSVP",
  languageGroup: "Language · Ngôn ngữ",
  switchTo: "Xem bằng tiếng Việt",
  eyebrow: "Wedding Reception",
  dateCaps: "Saturday · November 6 · 2027",
  groom: "Peyton Nguyen",
  bride: "Liane Nguyen",
  rsvpTitle: "Please RSVP",
  rsvpText: "Kindly let us know if you can join us by September 1, 2027.",
  kidsNote: "One person can RSVP for the whole family, kids included.",
  rsvpButton: "RSVP now",
  daysLeftToReply: (days) => (days === 1 ? "1 day left to reply" : `${days} days left to reply`),
  familiesTitle: "With our families",
  familiesIntro:
    "Together with our parents, we invite you to celebrate our marriage at a dinner reception.",
  groomSide: "Son of",
  brideSide: "Daughter of",
  groomParents: ["Nuoi Nguyen", "Hang Nguyen"],
  brideParents: ["Chanh Nguyen", "Nhuhien Nguyen"],
  receptionTitle: "The reception",
  whenLabel: "When",
  whenDate: "Saturday, November 6, 2027",
  whenTime: "at six o’clock in the evening",
  daysToGo: (days) => (days === 1 ? "1 day to go" : `${days} days to go`),
  addToCalendar: "Add to calendar",
  whereLabel: "Where",
  venueName: "Canton House",
  scheduleLabel: "The evening",
  schedule: [
    { time: "6:00 PM", what: "Arrival, cocktail hour & photos with the couple" },
    { time: "7:00 PM", what: "Reception begins" },
    { time: "7:30 PM", what: "Dinner is served" },
  ],
  attireTitle: "What to wear",
  attireKind: "Formal attire",
  attireText: "Every color is warmly welcome. We kindly ask that you refrain from wearing white or cream.",
  attireNo: "Kindly avoid",
  attireAvoid: [
    { name: "White", color: "#FFFFFF" },
    { name: "Cream", color: "#F3EAD8" },
  ],
  giftsTitle: "Gifts",
  giftsLead: "Your presence is the greatest gift of all.",
  giftsText: "If you would like to honor us with a gift, a monetary gift is warmly appreciated.",
  cardBox: "A card box will be at the reception.",
  reminderTitle: "Haven’t replied yet?",
  closing: "We can’t wait to celebrate with you.",
  questions: "Questions? Reach out to Peyton, Liane, or our parents.",
  footerDate: "November 6, 2027",
  form: {
    title: "RSVP",
    closeLabel: "Close",
    intro:
      "Kindly let us know if you can join us by September 1, 2027. One person can RSVP for the whole family.",
    nameLabel: "Your name",
    firstName: "First name",
    lastName: "Last name",
    familyNameFirst: false,
    attendQuestion: "Will you be joining us?",
    yes: "Joyfully accepts",
    no: "Regretfully declines",
    sideQuestion: "Whose guest are you?",
    sideHelp: "This helps us seat you with the right family.",
    sidePeyton: "Peyton’s family and friends",
    sideLiane: "Liane’s family and friends",
    sideMissing: "Please let us know whose guest you are.",
    countLabel: "How many people in your family are coming?",
    countHelp: "Count everyone who is coming, including you and any kids. Then add each person’s name below.",
    fewer: "Fewer guests",
    more: "More guests",
    guest: "Guest",
    contactLabel: "Phone or email",
    contactPlaceholder: "In case we need to reach you",
    optional: "(optional)",
    messageLabel: "A message for Peyton & Liane",
    missingFields: "Please let us know if you can come and add your name.",
    sendFailed:
      "Sorry, your RSVP didn’t go through. Please try again, or reach out to Peyton, Liane, or our parents.",
    send: "Send RSVP",
    sending: "Sending…",
    deadline: "Please reply by September 1, 2027",
    yesTitle: "Thank you!",
    yesText: "We can’t wait to celebrate with you on November 6.",
    noTitle: "Thank you for letting us know",
    noText: "You’ll be missed, and we’ll be thinking of you.",
    back: "Back to the website",
  },
};

const vi: SiteCopy = {
  htmlTitle: "Peyton & Liane · Tiệc Cưới",
  monogramLabel: "Peyton và Liane, về đầu trang",
  rsvpShort: "Xác nhận",
  languageGroup: "Ngôn ngữ · Language",
  switchTo: "Read in English",
  eyebrow: "Tiệc Cưới",
  dateCaps: "Thứ Bảy · ngày 6 tháng 11 · 2027",
  groom: "Peyton Nguyễn",
  bride: "Liane Nguyễn",
  rsvpTitle: "Xác Nhận Tham Dự",
  rsvpText:
    "Vui lòng cho chúng tôi biết quý khách có thể đến dự hay không trước ngày 1 tháng 9 năm 2027.",
  kidsNote: "Chỉ cần một người xác nhận cho cả gia đình, kể cả trẻ em.",
  rsvpButton: "Xác nhận tham dự",
  daysLeftToReply: (days) => `Còn ${days} ngày để xác nhận`,
  familiesTitle: "Gia đình hai bên",
  familiesIntro: "Trân trọng kính mời quý khách đến dự tiệc cưới của chúng tôi.",
  groomSide: "Nhà Trai",
  brideSide: "Nhà Gái",
  groomParents: ["Ông Nuôi Nguyễn", "Bà Hằng Nguyễn"],
  brideParents: ["Ông Chánh Nguyễn", "Bà NhưHiền Nguyễn"],
  receptionTitle: "Tiệc cưới",
  whenLabel: "Thời gian",
  whenDate: "Thứ Bảy, ngày 6 tháng 11 năm 2027",
  whenTime: "vào lúc sáu giờ tối",
  daysToGo: (days) => `${days} ngày nữa`,
  addToCalendar: "Thêm vào lịch",
  whereLabel: "Địa điểm",
  venueName: "Nhà hàng Canton House",
  scheduleLabel: "Chương trình",
  schedule: [
    { time: "6:00 tối", what: "Đón khách, thức uống chào mừng & chụp ảnh cùng cô dâu chú rể" },
    { time: "7:00 tối", what: "Khai tiệc" },
    { time: "7:30 tối", what: "Dùng bữa tối" },
  ],
  attireTitle: "Trang phục",
  attireKind: "Trang phục trang trọng",
  attireText: "Mọi màu sắc đều được trân trọng đón nhận. Kính mong quý khách vui lòng tránh trang phục màu trắng hoặc màu kem.",
  attireNo: "Xin vui lòng tránh",
  attireAvoid: [
    { name: "Trắng", color: "#FFFFFF" },
    { name: "Kem", color: "#F3EAD8" },
  ],
  giftsTitle: "Quà mừng",
  giftsLead: "Sự hiện diện của quý khách là món quà quý giá nhất.",
  giftsText: "Nếu quý khách có nhã ý mừng cưới, chúng tôi xin phép được nhận bằng phong bì.",
  cardBox: "Sẽ có hộp đựng phong bì tại tiệc cưới.",
  reminderTitle: "Quý khách chưa xác nhận?",
  closing: "Rất mong được đón tiếp quý khách.",
  questions: "Nếu có thắc mắc, xin quý khách liên lạc với Peyton, Liane hoặc bố mẹ hai bên.",
  footerDate: "Ngày 6 tháng 11 năm 2027",
  form: {
    title: "Xác Nhận Tham Dự",
    closeLabel: "Đóng",
    intro:
      "Vui lòng cho chúng tôi biết quý khách có thể đến dự hay không trước ngày 1 tháng 9 năm 2027. Chỉ cần một người xác nhận cho cả gia đình.",
    nameLabel: "Họ và tên của quý khách",
    firstName: "Tên",
    lastName: "Họ",
    familyNameFirst: true,
    attendQuestion: "Quý khách có đến dự không?",
    yes: "Rất vui được đến dự",
    no: "Rất tiếc không thể đến",
    sideQuestion: "Quý khách là khách của nhà nào?",
    sideHelp: "Để chúng tôi sắp xếp chỗ ngồi cho quý khách.",
    sidePeyton: "Gia đình và bạn bè của Peyton",
    sideLiane: "Gia đình và bạn bè của Liane",
    sideMissing: "Vui lòng cho biết quý khách là khách của nhà nào.",
    countLabel: "Gia đình quý khách có bao nhiêu người đến dự?",
    countHelp: "Xin tính cả quý khách và tất cả những người đi cùng, kể cả trẻ em. Sau đó ghi họ tên từng người bên dưới.",
    fewer: "Bớt một khách",
    more: "Thêm một khách",
    guest: "Khách thứ",
    contactLabel: "Số điện thoại hoặc email",
    contactPlaceholder: "Để chúng tôi liên lạc khi cần",
    optional: "(không bắt buộc)",
    messageLabel: "Lời nhắn gửi Peyton & Liane",
    missingFields: "Vui lòng cho biết quý khách có đến dự không và điền họ tên.",
    sendFailed:
      "Xin lỗi, chưa gửi được xác nhận. Vui lòng thử lại, hoặc liên lạc với Peyton, Liane hoặc bố mẹ hai bên.",
    send: "Gửi xác nhận",
    sending: "Đang gửi…",
    deadline: "Vui lòng trả lời trước ngày 1 tháng 9 năm 2027",
    yesTitle: "Cảm ơn quý khách!",
    yesText: "Rất mong được đón tiếp quý khách vào ngày 6 tháng 11.",
    noTitle: "Cảm ơn quý khách đã cho biết",
    noText: "Chúng tôi sẽ rất nhớ quý khách.",
    back: "Quay lại trang web",
  },
};

export const SITE_COPY: Record<Language, SiteCopy> = { en, vi };

export const LINK_PREVIEW = {
  title: "Peyton & Liane · Wedding Reception",
  description:
    "Saturday, November 6, 2027 · Canton House, Duluth, Georgia. Please RSVP by September 1. · Tiệc cưới — vui lòng xác nhận tham dự trước ngày 1 tháng 9.",
} as const;
