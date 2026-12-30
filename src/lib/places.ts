export type GuideSection = {
  heading: string;
  paragraphs: string[];
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export type GuideLink = {
  href: string;
  label: string;
};

export type CityPage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  links: GuideLink[];
};

export type AirportPage = {
  slug: string;
  code: string;
  name: string;
  /** City, or county when the city is not stated. */
  place: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  links: GuideLink[];
};

const SERVICE_LINKS: GuideLink[] = [
  { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
  { href: "/services/real-estate", label: "Real estate listing media" },
  { href: "/services/aviation-facilities", label: "FBO, hangar, and flight school media" },
  { href: "/services/drone-aerial", label: "Drone aerial photography" },
  { href: "/service-area", label: "Southern California service area" },
];

export const CITY_PAGES: CityPage[] = [
  {
    slug: "corona",
    name: "Corona",
    title: "Corona Aircraft and Listing Photos | Airmets",
    description:
      "Aircraft, listing, and drone photography offered in or near Corona, California. Ground sessions at Corona Municipal Airport (AJO) when access is granted.",
    h1: "Aircraft and listing photography in Corona",
    intro:
      "Airmets offers aircraft listing photography, real estate listing media, FBO and hangar photography, and FAA Part 107 drone work in or near Corona. The studio is based near Corona. A drone flight is confirmed only after the airspace check for that address.",
    sections: [
      {
        heading: "Listing photos in or near Corona",
        paragraphs: [
          "A home or estate visit can cover interiors, exteriors, and twilight when twilight is on the schedule. Aerial stills and a short 4K clip are added only when that property can be flown. If it cannot, the ground set still goes ahead.",
          "The portfolio on this site includes a townhome community and a community recreation area in Corona.",
        ],
      },
      {
        heading: "Corona Municipal Airport (AJO)",
        paragraphs: [
          "Corona Municipal Airport (AJO) is in Corona, California. Aircraft listing photos and facility photos are planned from the ground, with access from the owner, FBO, or airport. A drone pass at the field is separate, and it happens only when the FAA and the airport both allow it.",
          "Chino Airport (CNO) is a different field in Chino. Aircraft and facility work there is described on the Chino Airport page, not on this city page.",
        ],
      },
      {
        heading: "What to send with a Corona quote",
        paragraphs: [
          "Send the property address or the airport, the date, and whether you need exteriors, interiors, a facility walk-through, or a drone pass. Airmets does not publish a rate card. The written quote lists the files for that visit, usually within one business day.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you photograph homes in Corona?",
        answer:
          "Yes. Listing photography is offered in or near Corona. The portfolio includes a townhome community and a community recreation area in Corona. Aerial coverage is confirmed for the specific address.",
      },
      {
        question: "Can you fly a drone over a Corona property?",
        answer:
          "Only when FAA rules and the property allow it. If the address cannot be flown, the visit stays on the ground and the quote says so before you book.",
      },
      {
        question: "Do you photograph aircraft at Corona Municipal Airport?",
        answer:
          "Yes, from the ground, when the owner, FBO, or airport grants access. Drone coverage at AJO is included only when the FAA and the airport both allow the flight.",
      },
    ],
    links: [
      ...SERVICE_LINKS,
      { href: "/airports/ajo", label: "Corona Municipal Airport (AJO)" },
      { href: "/airports/cno", label: "Chino Airport (CNO)" },
      { href: "/portfolio", label: "Portfolio" },
    ],
  },
  {
    slug: "riverside",
    name: "Riverside",
    title: "Riverside Listing and Aerial Photos | Airmets",
    description:
      "Listing media, aircraft photography, and drone work offered in or near Riverside, California. Riverside Municipal Airport (RAL) sessions depend on access.",
    h1: "Listing and aircraft photography in Riverside",
    intro:
      "Airmets offers listing photography, aircraft and facility photography, and FAA Part 107 drone work in or near Riverside. Riverside is part of the Inland Empire coverage on the service area page.",
    sections: [
      {
        heading: "Home listings in or near Riverside",
        paragraphs: [
          "A listing visit can include interiors, exteriors, and twilight when you schedule twilight. Aerial stills and 4K video are added after the airspace check says that address can be flown. If the flight is not available, you still receive the ground photos.",
          "Tell us the address, the go-live date, and any HOA or access limits during intake. The check is for the property, not only the city name.",
        ],
      },
      {
        heading: "Riverside Municipal Airport (RAL)",
        paragraphs: [
          "Riverside Municipal Airport (RAL) is in Riverside, California. Aircraft photos and facility photos (lobby, ramp, hangar, classroom, or shop) are ground sessions planned around badges, escorts, and whoever grants access.",
          "Ontario International Airport (ONT) is a different airport, in Ontario. Work there is on the Ontario airport page.",
        ],
      },
      {
        heading: "How a Riverside quote is written",
        paragraphs: [
          "Share the address or airport, the date, and the scope. Interior coverage, a second visit, and air-to-air are priced separately when you need them. You receive a written quote, usually within one business day.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you cover Riverside home listings?",
        answer:
          "Yes. Real estate listing media is offered in or near Riverside, including twilight when it is scheduled. Aerial stills are confirmed per address.",
      },
      {
        question: "Can interiors and a drone flight share one visit?",
        answer:
          "Often, when daylight and airspace allow. The flight is confirmed before shoot day. If it cannot be flown, the ground photos still proceed.",
      },
      {
        question: "Which airport page covers aircraft work in Riverside?",
        answer:
          "Riverside Municipal Airport (RAL). Sessions are planned as ground photography with access from the owner, FBO, or airport.",
      },
    ],
    links: [
      ...SERVICE_LINKS,
      { href: "/airports/ral", label: "Riverside Municipal Airport (RAL)" },
      { href: "/airports/ont", label: "Ontario International Airport (ONT)" },
    ],
  },
  {
    slug: "temecula",
    name: "Temecula",
    title: "Temecula Real Estate Drone Photos | Airmets",
    description:
      "Real estate photography and drone coverage offered in or near Temecula, California. Aircraft work in this part of Riverside County is planned at French Valley Airport (F70).",
    h1: "Real estate and drone photography in Temecula",
    intro:
      "Airmets offers real estate listing media and FAA Part 107 drone photography in or near Temecula. Twilight is available when it is on the schedule.",
    sections: [
      {
        heading: "Listing media in or near Temecula",
        paragraphs: [
          "Ground photos cover interiors, exteriors, and the details a buyer uses to judge the house. Twilight exteriors need a later arrival, so request them when you book. Aerial stills and a short 4K clip show the lot and the surroundings only when the address can be flown.",
          "One booking can cover the ground set and a cleared drone pass when daylight and access allow. The proposal states the turnaround before you book.",
        ],
      },
      {
        heading: "French Valley Airport (F70)",
        paragraphs: [
          "French Valley Airport (F70) is in Riverside County. Aircraft and facility photography for clients using F70 is on the French Valley airport page.",
          "A drone flight at the airport is not assumed. It is added only when the FAA and the airport both allow it. Most aircraft and facility sessions stay on the ground for that reason.",
        ],
      },
      {
        heading: "Booking a Temecula listing",
        paragraphs: [
          "Send the address, the listing date, and whether you want interiors, twilight, aerials, or all three. Note rooms that should stay out of frame. Airmets does not publish a rate card.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you photograph listings in Temecula?",
        answer:
          "Yes, in or near Temecula. Share the address, the listing date, and whether you want interiors, twilight, or aerials.",
      },
      {
        question: "Is a drone flight included automatically?",
        answer:
          "No. Drone stills and 4K video are included only when FAA rules and the property allow the flight. The ground photos do not depend on that flight.",
      },
      {
        question: "Where are aircraft sessions planned for this part of the county?",
        answer:
          "At French Valley Airport (F70) in Riverside County, with access from the owner, FBO, or airport. See the F70 page for how those sessions are scoped.",
      },
    ],
    links: [
      { href: "/services/real-estate", label: "Real estate listing media" },
      { href: "/services/drone-aerial", label: "Drone aerial photography" },
      { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
      { href: "/airports/f70", label: "French Valley Airport (F70)" },
      { href: "/service-area", label: "Southern California service area" },
    ],
  },
  {
    slug: "palm-springs",
    name: "Palm Springs",
    title: "Palm Springs Aerial Photography | Airmets",
    description:
      "Aerial and listing photography offered in or near Palm Springs, California, plus aircraft and facility photos at Palm Springs International Airport (PSP).",
    h1: "Aerial and listing photography in Palm Springs",
    intro:
      "Airmets offers listing photography, aircraft and facility photography, and FAA Part 107 drone work in or near Palm Springs. Palm Springs is listed with the Coachella Valley on the service area page.",
    sections: [
      {
        heading: "Listings in or near Palm Springs",
        paragraphs: [
          "Listing photos can cover interiors, exteriors, and twilight. Aerial stills help show the lot, the approach, and the surroundings when that address can be flown. Weather, access, and airspace decide the flight, the same way they do elsewhere in Southern California.",
          "Desert, resort, and view properties are part of the work offered in or near Palm Springs. A quote starts with the exact address, not only the city.",
        ],
      },
      {
        heading: "Palm Springs International Airport (PSP)",
        paragraphs: [
          "Palm Springs International Airport (PSP) is in Palm Springs, California. Aircraft listing photos and facility photos are ground work unless the FAA and the airport both allow a drone pass.",
          "Share who grants ramp or hangar access, and whether the set is exterior only or includes the cabin and flight deck. Air-to-air is a separate quote.",
        ],
      },
      {
        heading: "Scheduling around the desert day",
        paragraphs: [
          "Twilight and low-sun exteriors need a clear weather window and a later arrival. If wind or visibility would make a drone flight unsafe, the flight is postponed. Ground photos can still be planned when the location allows them.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you photograph homes in Palm Springs?",
        answer:
          "Yes, in or near Palm Springs. Twilight can be scheduled. Aerial coverage depends on the address, the weather, and FAA rules.",
      },
      {
        question: "Can you photograph an aircraft at PSP?",
        answer:
          "Yes, from the ground, with access from the owner, FBO, or airport. A drone flight is confirmed before shoot day, and only when the FAA and the airport both allow it.",
      },
      {
        question: "What if the property cannot be flown?",
        answer:
          "The job stays on the ground, and the quote says so before the shoot. You still receive the ground listing set you booked.",
      },
    ],
    links: [
      { href: "/services/real-estate", label: "Real estate listing media" },
      { href: "/services/drone-aerial", label: "Drone aerial photography" },
      { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
      { href: "/services/aviation-facilities", label: "FBO, hangar, and flight school media" },
      { href: "/airports/psp", label: "Palm Springs International Airport (PSP)" },
      { href: "/service-area", label: "Southern California service area" },
    ],
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    title: "Los Angeles Aerial Photography | Airmets",
    description:
      "Aerial, listing, and aircraft photography offered in or near Los Angeles. A drone flight is confirmed only after an airspace check for that address.",
    h1: "Aerial and listing photography in Los Angeles",
    intro:
      "Airmets offers aircraft listing photography, real estate listing media, facility photography, and FAA Part 107 drone work in or near Los Angeles. Greater Los Angeles is on the service area page. A drone flight is not assumed for every address.",
    sections: [
      {
        heading: "Listings in or near Los Angeles",
        paragraphs: [
          "Ground photos cover interiors, exteriors, and twilight when twilight is scheduled. Aerial context is added when the property can be flown. Hillside, view, and urban lots are planned around access and the airspace check.",
          "Send the street address. City name alone is not enough to say whether a flight can be planned.",
        ],
      },
      {
        heading: "Aircraft and facilities",
        paragraphs: [
          "Aircraft and facility sessions in or near Los Angeles are ground photography unless the FAA and that airport both allow a drone pass. Name the airport when you request the quote.",
          "The set can be exterior only, or it can include the cabin and flight deck. Air-to-air needs its own quote.",
        ],
      },
      {
        heading: "Airspace, in general",
        paragraphs: [
          "Commercial drone flights are conducted under FAA Part 107. Controlled airspace, temporary restrictions, weather, and property access can all block a flight on a given day. The airspace planning article on the blog explains that process for Southern California work.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you cover Los Angeles listings?",
        answer:
          "Yes, in or near Los Angeles. Send the address so the airspace check is for that property.",
      },
      {
        question: "Can every Los Angeles address be flown?",
        answer:
          "No. Some sites cannot be flown. The quote then stays with ground photography, and it says so before you book.",
      },
      {
        question: "How do aircraft quotes work in Los Angeles?",
        answer:
          "Send the airport, when the aircraft is available, who grants access, and whether you need the exterior, the cabin, or both.",
      },
    ],
    links: [
      ...SERVICE_LINKS,
      { href: "/blog/airspace-planning-laanc-guide", label: "Airspace planning guide" },
      { href: "/blog/aerial-media-for-real-estate-listings", label: "Aerial media for listings" },
    ],
  },
];

export const AIRPORT_PAGES: AirportPage[] = [
  {
    slug: "cno",
    code: "CNO",
    name: "Chino Airport",
    place: "Chino, California",
    title: "Chino Airport Photos (CNO) | Airmets",
    description:
      "Aircraft listing and facility photography at Chino Airport (CNO) in Chino, California. Ground sessions with access. Drone coverage only when it is allowed.",
    h1: "Aircraft and facility photography at Chino Airport (CNO)",
    intro:
      "Chino Airport (CNO) is in Chino, California. Airmets offers aircraft listing photography and facility photography for clients working at this airport.",
    sections: [
      {
        heading: "What a Chino session covers",
        paragraphs: [
          "A standard aircraft session is shot from the ground, on the ramp or in the hangar. Coverage walks from the exterior through the cabin, flight deck, and the details you want in the listing. A facility session can cover the lobby, ramp, hangar, classroom, or shop, as access allows.",
          "Permission comes from the owner, the FBO, or the airport. Tell us about badges, escorts, and anything that must stay out of frame before the day is set.",
        ],
      },
      {
        heading: "Drone flights at CNO",
        paragraphs: [
          "A drone pass is not part of the standard session. It is added only when the FAA and the airport both allow it. If they do not, the quote stays on the ground.",
          "Commercial drone work that does fly is conducted under FAA Part 107. Ramp access and the spaces on the shot list are confirmed before the day.",
        ],
      },
      {
        heading: "CNO is not Corona Municipal",
        paragraphs: [
          "Corona Municipal Airport (AJO) is a different field, in Corona. Listing photography in or near Corona is on the Corona page. Use the Chino page when the aircraft or the facility is at CNO.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you photograph an aircraft at Chino Airport?",
        answer:
          "Yes, from the ground, when the owner, FBO, or airport grants access. Share the availability window and whether the set is exterior only or includes the cabin and flight deck.",
      },
      {
        question: "Can you fly a drone at CNO?",
        answer:
          "Only when the FAA and the airport both allow it. If they do not, the session stays on the ground.",
      },
      {
        question: "If I book an aircraft session at Chino, will you publish the type?",
        answer:
          "No. Portfolio use is separate from the listing delivery and only happens with your written permission. We do not publish tail numbers or model names from a client aircraft.",
      },
    ],
    links: [
      { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
      { href: "/services/aviation-facilities", label: "FBO, hangar, and flight school media" },
      { href: "/services/drone-aerial", label: "Drone aerial photography" },
      { href: "/airports/ajo", label: "Corona Municipal Airport (AJO)" },
      { href: "/areas/corona", label: "Photography in Corona" },
      { href: "/service-area", label: "Southern California service area" },
    ],
  },
  {
    slug: "ajo",
    code: "AJO",
    name: "Corona Municipal Airport",
    place: "Corona, California",
    title: "Corona Airport Photos (AJO) | Airmets",
    description:
      "Aircraft and facility photography at Corona Municipal Airport (AJO) in Corona, California. Ground coverage with access. A drone pass only if it is allowed.",
    h1: "Aircraft and facility photography at Corona Municipal Airport (AJO)",
    intro:
      "Corona Municipal Airport (AJO) is in Corona, California. Airmets offers aircraft listing photography and facility photography for clients working at this airport. The studio is based near Corona.",
    sections: [
      {
        heading: "Ground photography at AJO",
        paragraphs: [
          "Aircraft photos are made on the ramp or in the hangar: exterior, cabin, flight deck, and details, in the combination you book. Facility photos can include the lobby, ramp, hangar, training space, or shop when those areas are cleared.",
          "We confirm who grants access before the day. A short prep list covers a clean exterior, a staged cabin, and whether the panel should be powered.",
        ],
      },
      {
        heading: "When a drone is not the right tool",
        paragraphs: [
          "The listing or facility set is planned as ground photography. A drone orbit is an add-on, confirmed only when the FAA and the airport both allow the flight. If they do not, you hear that before shoot day.",
        ],
      },
      {
        heading: "Related Corona work",
        paragraphs: [
          "Home and estate photography in or near Corona, including the townhome and recreation aerials already in the portfolio, is on the Corona city page. Chino Airport (CNO) is a different field.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is AJO the same airport as Chino?",
        answer:
          "No. Corona Municipal Airport (AJO) is in Corona. Chino Airport (CNO) is in Chino. Each field has its own page.",
      },
      {
        question: "What has to be ready before an aircraft shoot at AJO?",
        answer:
          "A clean exterior, the cabin staged the way you want it shown, loose items out of the hero angles, and someone who can power the avionics if you want flight-deck photos.",
      },
      {
        question: "Can you photograph an FBO or flight school at AJO?",
        answer:
          "Yes, with access from the facility. Tell us about badges, escorts, and rooms or ramps that are off limits when you request the quote.",
      },
    ],
    links: [
      { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
      { href: "/services/aviation-facilities", label: "FBO, hangar, and flight school media" },
      { href: "/areas/corona", label: "Photography in Corona" },
      { href: "/airports/cno", label: "Chino Airport (CNO)" },
      { href: "/service-area", label: "Southern California service area" },
    ],
  },
  {
    slug: "ral",
    code: "RAL",
    name: "Riverside Municipal Airport",
    place: "Riverside, California",
    title: "Riverside Airport Photos (RAL) | Airmets",
    description:
      "Aircraft listing and facility photography at Riverside Municipal Airport (RAL) in Riverside, California. Sessions are planned from the ground unless a flight is allowed.",
    h1: "Aircraft and facility photography at Riverside Municipal Airport (RAL)",
    intro:
      "Riverside Municipal Airport (RAL) is in Riverside, California. Airmets offers aircraft listing photography and facility photography for clients working at this airport.",
    sections: [
      {
        heading: "Aircraft listings at RAL",
        paragraphs: [
          "The ground set is built for a broker page or a sales listing: exterior walkaround, then cabin, flight deck, and details when that scope is booked. Edited stills are delivered in web and print sizes stated in the proposal.",
          "Air-to-air is not part of a standard session. It needs another aircraft, a formation plan, and its own quote.",
        ],
      },
      {
        heading: "Hangars, schools, and shops",
        paragraphs: [
          "Facility photography is planned around the operating schedule. A visit can cover the ramp, lobby, training space, shop floor, and exterior when those areas are cleared in advance. Aircraft on the ramp are included only with permission from each operator.",
        ],
      },
      {
        heading: "RAL is not Ontario",
        paragraphs: [
          "Ontario International Airport (ONT) is in Ontario, California, and has its own page. Listing photography in or near the city of Riverside is on the Riverside city page. Use this page when the job is at RAL.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you shoot aircraft at Riverside Municipal Airport?",
        answer:
          "Yes. The standard session is ground photography on the ramp or in the hangar, with access arranged before the day.",
      },
      {
        question: "Will you fly a drone over RAL?",
        answer:
          "Only with FAA authorization and airport permission. If the field cannot be flown, the proposal stays on the ground and says so.",
      },
      {
        question: "Can a flight school book a facility session at RAL?",
        answer:
          "Yes. Classrooms, the aircraft line, and the ramp can be on the shot list when the school clears those spaces.",
      },
    ],
    links: [
      { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
      { href: "/services/aviation-facilities", label: "FBO, hangar, and flight school media" },
      { href: "/areas/riverside", label: "Photography in Riverside" },
      { href: "/airports/ont", label: "Ontario International Airport (ONT)" },
      { href: "/service-area", label: "Southern California service area" },
    ],
  },
  {
    slug: "ont",
    code: "ONT",
    name: "Ontario International Airport",
    place: "Ontario, California",
    title: "Ontario Airport Photos (ONT) | Airmets",
    description:
      "Aircraft and facility photography at Ontario International Airport (ONT) in Ontario, California. Ground sessions with access. Drone coverage only when the FAA and the airport allow it.",
    h1: "Aircraft and facility photography at Ontario International Airport (ONT)",
    intro:
      "Ontario International Airport (ONT) is in Ontario, California. Airmets offers aircraft listing photography and facility photography for clients working at this airport.",
    sections: [
      {
        heading: "How an ONT session is scoped",
        paragraphs: [
          "Tell us which aircraft or which spaces, who will escort the shoot, and which areas are off limits. The proposal matches that access. It does not assume a drone flight.",
          "Aircraft stills can cover the exterior, cabin, and flight deck. Facility stills can cover customer areas, hangar space, and the ramp when those are cleared. Web, print, and social crops come from the same edit.",
        ],
      },
      {
        heading: "Drone coverage is conditional",
        paragraphs: [
          "A drone flight at ONT is included only when the FAA and the airport both allow it. If the field cannot be flown, the session is quoted as ground photography, and you hear that before shoot day.",
        ],
      },
      {
        heading: "Nearby pages",
        paragraphs: [
          "Riverside Municipal Airport (RAL) is a different airport, in Riverside. Home listing photography in or near Riverside is on the Riverside city page.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you photograph an aircraft at Ontario International?",
        answer:
          "Yes, from the ground, when the owner, FBO, or airport grants access and an escort if one is required.",
      },
      {
        question: "Is a drone flight available at ONT?",
        answer:
          "Only when the FAA and the airport both allow it. If they do not, the session is quoted as ground photography.",
      },
      {
        question: "What should I include in the quote request?",
        answer:
          "The airport, the date the aircraft or facility is available, who grants access, and whether you need exterior, cabin, or facility spaces.",
      },
    ],
    links: [
      { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
      { href: "/services/aviation-facilities", label: "FBO, hangar, and flight school media" },
      { href: "/services/drone-aerial", label: "Drone aerial photography" },
      { href: "/airports/ral", label: "Riverside Municipal Airport (RAL)" },
      { href: "/areas/riverside", label: "Photography in Riverside" },
      { href: "/service-area", label: "Southern California service area" },
    ],
  },
  {
    slug: "f70",
    code: "F70",
    name: "French Valley Airport",
    place: "Riverside County, California",
    title: "French Valley Photos (F70) | Airmets",
    description:
      "Aircraft and facility photography at French Valley Airport (F70) in Riverside County, California. Ground sessions with access. A drone pass only when it is allowed.",
    h1: "Aircraft and facility photography at French Valley Airport (F70)",
    intro:
      "French Valley Airport (F70) is in Riverside County, California. Airmets offers aircraft listing photography and facility photography for clients working at this airport.",
    sections: [
      {
        heading: "Aircraft and facility photos at F70",
        paragraphs: [
          "Sessions are planned from the ground. An aircraft set can include the exterior, cabin, flight deck, and details. A facility set can include the ramp, lobby, hangar, classroom, or shop when access allows.",
          "Share badge or escort rules with the quote request. Aircraft that should not appear in frame can be kept out of the shot list.",
        ],
      },
      {
        heading: "Drone add-on",
        paragraphs: [
          "Drone stills or 4K video are included only when the FAA and the airport both allow the flight. If they do not, the job stays on the ground. Commercial flights that do proceed are conducted under FAA Part 107.",
        ],
      },
      {
        heading: "Temecula listings are a different page",
        paragraphs: [
          "Real estate and drone photography offered in or near Temecula is on the Temecula city page. French Valley Airport (F70) is in Riverside County.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which city is French Valley Airport in?",
        answer:
          "French Valley Airport (F70) is in Riverside County, California.",
      },
      {
        question: "Can you photograph a hangar or flight school at F70?",
        answer:
          "Yes, with access from the facility. The visit is scoped around the spaces you clear in advance.",
      },
      {
        question: "Do Temecula home listings get booked on this page?",
        answer:
          "No. Home listings in or near Temecula are quoted from the Temecula page. Use this page for aircraft or facility work at F70.",
      },
    ],
    links: [
      { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
      { href: "/services/aviation-facilities", label: "FBO, hangar, and flight school media" },
      { href: "/areas/temecula", label: "Photography in Temecula" },
      { href: "/service-area", label: "Southern California service area" },
    ],
  },
  {
    slug: "psp",
    code: "PSP",
    name: "Palm Springs International Airport",
    place: "Palm Springs, California",
    title: "Palm Springs Airport (PSP) | Airmets",
    description:
      "Aircraft listing and facility photography at Palm Springs International Airport (PSP) in Palm Springs, California. Ground work with access. Drone coverage only when allowed.",
    h1: "Aircraft and facility photography at Palm Springs International Airport (PSP)",
    intro:
      "Palm Springs International Airport (PSP) is in Palm Springs, California. Airmets offers aircraft listing photography and facility photography for clients working at this airport.",
    sections: [
      {
        heading: "Listing photos on the ground",
        paragraphs: [
          "A buyer-facing set starts with the exterior and continues through the cabin and flight deck when you book that scope. The prep list asks for a clean exterior, a staged cabin, and a plan for powering the panel.",
          "Facility photos follow the same access rule: badges, escorts, and off-limit areas are settled before the day, not during it.",
        ],
      },
      {
        heading: "Flights over PSP",
        paragraphs: [
          "Do not assume a drone orbit. It is quoted only after the FAA and the airport both allow it. Heat, wind, and visibility can also move a flight, the same way they can anywhere else in Southern California.",
        ],
      },
      {
        heading: "Palm Springs listings",
        paragraphs: [
          "Home, estate, and twilight photography offered in or near Palm Springs is on the Palm Springs city page. Use this page when the subject is an aircraft or a facility at PSP.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where is PSP?",
        answer: "Palm Springs International Airport (PSP) is in Palm Springs, California.",
      },
      {
        question: "Can you fly a drone at Palm Springs International?",
        answer:
          "Only when the FAA and the airport both allow it. Aircraft and facility sessions are planned as ground photography first.",
      },
      {
        question: "Can you also photograph a Palm Springs home?",
        answer:
          "Yes. Listing photography in or near Palm Springs is a separate service. It can be quoted on its own or alongside an airport session when the schedule allows.",
      },
    ],
    links: [
      { href: "/services/aircraft-for-sale", label: "Aircraft for sale photography" },
      { href: "/services/aviation-facilities", label: "FBO, hangar, and flight school media" },
      { href: "/services/real-estate", label: "Real estate listing media" },
      { href: "/areas/palm-springs", label: "Photography in Palm Springs" },
      { href: "/service-area", label: "Southern California service area" },
    ],
  },
];

export const CITY_PAGE_BY_SLUG = Object.fromEntries(CITY_PAGES.map((city) => [city.slug, city])) as Record<
  string,
  CityPage
>;

export const AIRPORT_PAGE_BY_SLUG = Object.fromEntries(
  AIRPORT_PAGES.map((airport) => [airport.slug, airport]),
) as Record<string, AirportPage>;

export const CITY_PAGE_BY_NAME = Object.fromEntries(
  CITY_PAGES.map((city) => [city.name, `/areas/${city.slug}`]),
) as Record<string, string>;

export function getCityPage(slug: string) {
  return CITY_PAGE_BY_SLUG[slug] ?? null;
}

export function getAirportPage(slug: string) {
  return AIRPORT_PAGE_BY_SLUG[slug] ?? null;
}
