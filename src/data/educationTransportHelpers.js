import { localities } from "./relocationData.js";

const STATE_TO_REGION = {
  "Tamil Nadu": "South",
  Karnataka: "South",
  Telangana: "South",
  Kerala: "South",
  "Andhra Pradesh": "South",
  Maharashtra: "West",
  Gujarat: "West",
  Rajasthan: "West",
  "Delhi NCR": "North",
  "Uttar Pradesh": "North",
  Haryana: "North",
  "Chandigarh (UT)": "North",
  Uttarakhand: "North",
  "West Bengal": "East",
  Odisha: "East",
  "Madhya Pradesh": "Central"
};

export const getRegionForState = (state) => STATE_TO_REGION[state] || "Other";

export const splitEntries = (value) =>
  String(value || "")
    .split("/")
    .map((part) => part.replace(/\(nearby\)/gi, "").trim())
    .filter(Boolean);

export const extractAirportCodes = (airportText) => {
  const matches = String(airportText || "").match(/\(([A-Z]{3})\)/g) || [];
  return matches.map((m) => m.slice(1, -1));
};

export const getPrimaryTransitModes = (transportText) => {
  const text = String(transportText || "").toLowerCase();
  const modes = [];
  if (text.includes("water metro")) {
    modes.push("Water Metro");
  } else if (text.includes("upcoming metro")) {
    modes.push("Upcoming Metro");
  } else if (text.includes("metro")) {
    modes.push("Metro");
  }
  if (text.includes("local rail")) modes.push("Local Rail");
  if (text.includes("brts") || text.includes("ibus")) modes.push("BRTS");
  if (
    text.includes("bus") ||
    text.includes("mtc") ||
    text.includes("tsrtc") ||
    text.includes("pmpml") ||
    text.includes("ksrtc") ||
    text.includes("tnstc") ||
    text.includes("jctsl") ||
    text.includes("ctu") ||
    text.includes("apsrtc")
  ) {
    modes.push("Bus");
  }
  if (text.includes("vikram")) modes.push("Shared Auto");
  if (text.includes("nh ") || text.includes("outer ring road") || text.includes("highway")) {
    modes.push("Highway / ORR");
  }
  if (text.includes("airport")) modes.push("Airport Link");
  return modes.length ? modes : ["Road Transit"];
};

export const getTransitCategory = (transportText) => {
  const text = String(transportText || "").toLowerCase();
  if (text.includes("metro") || text.includes("local rail")) return "metro";
  if (text.includes("brts") || text.includes("ibus")) return "brts";
  return "bus";
};

export const educationRecords = localities.map((loc) => {
  const isNearby = /\(nearby\)/i.test(loc.nearbySchools);
  const schoolNames = splitEntries(loc.nearbySchools);
  const region = getRegionForState(loc.state);
  const transitModes = getPrimaryTransitModes(loc.publicTransport);
  const hasMetroOrRail = getTransitCategory(loc.publicTransport) === "metro";

  return {
    ...loc,
    region,
    schoolNames,
    isNearby,
    proximityLabel: isNearby ? "Nearby Access" : "In Locality",
    transitModes,
    hasMetroOrRail
  };
});

export const transportationRecords = localities.map((loc) => {
  const region = getRegionForState(loc.state);
  const transitModes = getPrimaryTransitModes(loc.publicTransport);
  const transitCategory = getTransitCategory(loc.publicTransport);
  const airportCodes = extractAirportCodes(loc.airportConnectivity);
  const transitOptions = String(loc.publicTransport || "")
    .split("/")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    ...loc,
    region,
    transitModes,
    transitCategory,
    transitOptions,
    airportCodes
  };
});

export const uniqueSorted = (values) =>
  Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));

export const uniqueAirportHubs = (() => {
  const map = new Map();
  for (const rec of transportationRecords) {
    for (const code of rec.airportCodes) {
      if (!map.has(code)) {
        map.set(code, {
          code,
          airportName: rec.airportConnectivity.replace(/\s*\/\s*Jewar/i, "").trim(),
          cities: []
        });
      }
      const entry = map.get(code);
      if (!entry.cities.includes(rec.city)) {
        entry.cities.push(rec.city);
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => a.code.localeCompare(b.code));
})();

export const educationStats = {
  totalCities: educationRecords.length,
  totalSchoolMentions: educationRecords.reduce(
    (sum, item) => sum + item.schoolNames.length,
    0
  ),
  directLocalityCount: educationRecords.filter((item) => !item.isNearby).length,
  statesCovered: uniqueSorted(educationRecords.map((item) => item.state)).length,
  metroConnectedCount: educationRecords.filter((item) => item.hasMetroOrRail).length
};

export const transportationStats = {
  totalCities: transportationRecords.length,
  metroRailCount: transportationRecords.filter(
    (item) => item.transitCategory === "metro"
  ).length,
  brtsCount: transportationRecords.filter(
    (item) => item.transitCategory === "brts"
  ).length,
  busRoadCount: transportationRecords.filter(
    (item) => item.transitCategory === "bus"
  ).length,
  uniqueAirportCodes: uniqueAirportHubs.length
};

export const curriculumGuides = [
  {
    id: "cbse",
    name: "CBSE",
    fullName: "Central Board of Secondary Education",
    overview:
      "Most widely available national board across Indian cities, suited for families who may relocate between states.",
    bestFor: "Families looking for broad city coverage and national entrance exam alignment."
  },
  {
    id: "cisce",
    name: "ICSE / ISC",
    fullName: "Council for the Indian School Certificate Examinations",
    overview:
      "Known for strong emphasis on English language, literature, sciences and balanced internal assessments.",
    bestFor: "Students transitioning smoothly into analytical and writing-focused coursework."
  },
  {
    id: "ib",
    name: "IB",
    fullName: "International Baccalaureate",
    overview:
      "Inquiry-led international curriculum offered primarily by international and global schools in major metros.",
    bestFor: "Returning families from overseas systems who prefer global transferability."
  },
  {
    id: "igcse",
    name: "IGCSE / Cambridge",
    fullName: "Cambridge Assessment International Education",
    overview:
      "Internationally recognized subject-flexible curriculum commonly offered alongside IB or A-Levels in metro hubs.",
    bestFor: "Students who studied abroad or plan to apply to overseas universities."
  }
];

export const nriAdmissionChecklist = [
  {
    title: "Previous Academic Records",
    detail: "Original report cards or transcripts from the last 2–3 academic years abroad."
  },
  {
    title: "Transfer / Leaving Certificate",
    detail: "Official school transfer certificate (TC) or withdrawal letter from the previous school."
  },
  {
    title: "Identity & Residency Documents",
    detail: "Student and parent passport copies, OCI/PIO card or visa documents (where applicable), and birth certificate."
  },
  {
    title: "Address & Health Records",
    detail: "Indian residential proof (lease or utility bill), passport-size photos and immunization/medical records."
  }
];

export const mobilityGuidance = [
  {
    title: "Airport Arrival & First-Mile Transit",
    detail:
      "Major Indian airports offer prepaid taxi counters, app-based cab pickup zones, and dedicated metro or airport bus links in select metros (such as Delhi Airport Express)."
  },
  {
    title: "Daily Commute Planning",
    detail:
      "When shortlisting localities, factor in peak-hour commute time between your chosen neighbourhood, schools, and employment hubs — Metro, Water Metro, and BRTS corridors offer predictable travel times."
  },
  {
    title: "Driving Licence & Permits",
    detail:
      "Returning NRIs holding a valid foreign licence can check their state RTO (Parivahan) rules for International Driving Permits (IDP) or licence conversion requirements."
  },
  {
    title: "Household & Vehicle Relocation",
    detail:
      "Plan packers & movers timelines alongside your arrival date, keeping customs and port clearance schedules in mind if shipping personal belongings from overseas."
  }
];
