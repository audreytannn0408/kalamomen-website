export type ThemeId =
  | "velvet-royale"
  | "watercolor-swans"
  | "enchanted-garden"
  | "fairytale-castle"
  | "mocha-baroque"
  | "blush-petal"
  | "crimson-photobooth"
  | "manor-garden"
  | "wisteria-conservatory"
  | "editorial-quiet-luxury"
  | "seoul-ink-sketch"
  | "pastel-cloud-meadow"
  | "stacked-date-minimal"
  | "sunlit-seoul-studio"
  | "seoul-silk-ribbon";

export type InviteLang = "id" | "en";
export type EventType = "wedding" | "engagement";

export interface PersonProfile {
  shortName: string;
  fullName: string;
  parentsLine: string;
  instagram?: string;
}

export interface EventBlock {
  title: string;
  dateDisplay: string;
  timeDisplay: string;
  venueName: string;
  address: string;
  mapsUrl: string;
}

export interface LoveStoryItem {
  year: string;
  title: string;
  story: string;
}

export interface DressCodeSwatch {
  name: string;
  hex: string;
}

export interface GalleryItem {
  src: string;
  caption?: string;
}

export interface GiftAccount {
  bank: string;
  accountNumber: string;
  accountHolder: string;
}

export interface WishEntry {
  id?: string;
  name: string;
  attendance: "hadir" | "tidak_hadir" | "ragu";
  guests: number;
  message: string;
  createdAt: string;
}

export interface CustomColors {
  bg?: string;
  surface?: string;
  ink?: string;
  primary?: string;
  accent?: string;
}

export interface ClientInviteConfig {
  slug: string;
  themeId: ThemeId;
  lang: InviteLang;
  eventType: EventType;
  couple: {
    displayNames: string;
    monogram: string;
    subtitle?: string;
    quote: string;
    quoteAuthor?: string;
    bride: PersonProfile;
    groom: PersonProfile;
  };
  event: {
    /** ISO 8601 timestamp with timezone offset, e.g. 2027-06-12T10:00:00+07:00 */
    dateISO: string;
    /** Optional end ISO 8601 timestamp for calendar export */
    endDateISO?: string;
    dateDisplay: string;
    city: string;
    ceremony: EventBlock;
    reception: EventBlock;
  };
  loveStory: LoveStoryItem[];
  dressCode: {
    note: string;
    palette: DressCodeSwatch[];
  };
  gallery: GalleryItem[];
  gifts: {
    enabled: boolean;
    intro: string;
    accounts: GiftAccount[];
    shippingAddress?: string;
  };
  rsvp: {
    enabled: boolean;
    deadlineDisplay: string;
    maxGuests: number;
    webhookUrl?: string;
    initialWishes?: WishEntry[];
  };
  customColors?: CustomColors;
}

function formatGoogleCalDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "20270612T030000Z";
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function buildGoogleCalendarUrl(config: ClientInviteConfig): string {
  const start = formatGoogleCalDate(config.event.dateISO);
  const endIso =
    config.event.endDateISO ||
    new Date(new Date(config.event.dateISO).getTime() + 5 * 60 * 60 * 1000).toISOString();
  const end = formatGoogleCalDate(endIso);
  const title =
    config.eventType === "engagement"
      ? `Engagement of ${config.couple.displayNames}`
      : `The Wedding of ${config.couple.displayNames}`;
  const location = `${config.event.ceremony.venueName}, ${config.event.ceremony.address}`;
  const details = [
    config.event.ceremony.title + ": " + config.event.ceremony.timeDisplay + " @ " + config.event.ceremony.venueName,
    config.event.reception.title + ": " + config.event.reception.timeDisplay + " @ " + config.event.reception.venueName,
    "",
    "Digital Invitation by Kala Invites",
  ].join("\n");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
