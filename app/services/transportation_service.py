from typing import List, Optional

from app.schemas.transportation import (
    AirportInfo,
    NearbyTransitOption,
    PublicTransportInfo,
    RailwayInfo,
    TransportationRecord,
    TransportGuidance,
)

TRANSPORTATION_DATA: List[TransportationRecord] = [
    TransportationRecord(
        city="Bengaluru",
        locality="Indiranagar",
        airports=[
            AirportInfo(
                code="BLR",
                name="Kempegowda International Airport",
                city="Bengaluru",
                locality="Devanahalli",
                distance_from_center_km=35.0,
                connectivity_options=["KIA Airport Bus (BMTC Vayu Vajra)", "App Cabs (Uber/Ola)", "Prepaid Taxi"],
                notes="Allow extra buffer during peak office hours (8-11 AM, 5-9 PM).",
            )
        ],
        railways=[
            RailwayInfo(
                station_code="SBC",
                name="KSR Bengaluru City Junction",
                city="Bengaluru",
                locality="Majestic",
                major_connections=["Chennai", "Hyderabad", "Mumbai", "Delhi"],
                metro_connected=True,
            ),
            RailwayInfo(
                station_code="SMVB",
                name="Sir M. Visvesvaraya Terminal",
                city="Bengaluru",
                locality="Baiyappanahalli",
                major_connections=["Kolkata", "Patna", "Chennai", "Ernakulam"],
                metro_connected=True,
            ),
        ],
        public_transport=[
            PublicTransportInfo(
                mode="Metro",
                operator="Namma Metro (BMRCL)",
                coverage="Purple and Green lines across major residential and IT corridors",
                fare_range_inr="₹10 - ₹60",
                recommended_apps=["Namma Metro", "WhatsApp QR Ticketing"],
            ),
            PublicTransportInfo(
                mode="City Bus",
                operator="BMTC",
                coverage="Wide city coverage including AC Vajra and airport shuttles",
                fare_range_inr="₹5 - ₹250",
                recommended_apps=["Namma BMTC"],
            ),
            PublicTransportInfo(
                mode="Auto / Cab",
                operator="Private / Aggregators",
                coverage="Door-to-door last-mile connectivity",
                fare_range_inr="₹30 - ₹600+",
                recommended_apps=["Namma Yatri", "Uber", "Ola", "Rapido"],
            ),
        ],
        nearby_transit=[
            NearbyTransitOption(
                type="Metro Station",
                name="Indiranagar Metro Station (Purple Line)",
                locality="Indiranagar",
                distance_km=0.8,
                estimated_time_min=4,
            ),
            NearbyTransitOption(
                type="Bus Stop",
                name="CMH Road Bus Stop",
                locality="Indiranagar",
                distance_km=0.5,
                estimated_time_min=3,
            ),
        ],
    ),
    TransportationRecord(
        city="Delhi",
        locality="Saket",
        airports=[
            AirportInfo(
                code="DEL",
                name="Indira Gandhi International Airport",
                city="Delhi",
                locality="Palam",
                distance_from_center_km=16.0,
                connectivity_options=["Airport Express Metro", "DTC Airport Bus", "App Cabs", "Prepaid Taxi"],
                notes="Terminals 1, 2, and 3 handle domestic/international flights separately—verify terminal before leaving.",
            )
        ],
        railways=[
            RailwayInfo(
                station_code="NDLS",
                name="New Delhi Railway Station",
                city="Delhi",
                locality="Paharganj / Ajmeri Gate",
                major_connections=["Mumbai", "Kolkata", "Bengaluru", "Patna", "Chennai"],
                metro_connected=True,
            )
        ],
        public_transport=[
            PublicTransportInfo(
                mode="Metro",
                operator="DMRC (Delhi Metro)",
                coverage="Extensive NCR network connecting Delhi, Gurugram, Noida, and Ghaziabad",
                fare_range_inr="₹10 - ₹60",
                recommended_apps=["DMRC Travel", "Delhi Metro Rail"],
            ),
            PublicTransportInfo(
                mode="City Bus",
                operator="DTC / Cluster",
                coverage="AC and non-AC routes across Delhi NCR",
                fare_range_inr="₹5 - ₹25",
                recommended_apps=["Chartr"],
            ),
        ],
        nearby_transit=[
            NearbyTransitOption(
                type="Metro Station",
                name="Saket Metro Station (Yellow Line)",
                locality="Saket",
                distance_km=1.1,
                estimated_time_min=5,
            )
        ],
    ),
]

GUIDANCE_DATA: List[TransportGuidance] = [
    TransportGuidance(
        city=None,
        category="airport_transfer",
        title="Smooth Airport Arrivals for Returning NRIs",
        tips=[
            "Use official prepaid taxi counters or app pickup zones inside the terminal.",
            "Keep an active Indian SIM/eSIM or connect to airport Wi-Fi to book cabs.",
            "Save both terminal number and pickup pillar/gate before stepping out.",
        ],
    ),
    TransportGuidance(
        city=None,
        category="documents",
        title="Essential Travel & Driving Documents",
        tips=[
            "Carry a valid Indian Driving Licence or International Driving Permit (IDP) if renting a vehicle.",
            "Keep digital copies of ID proofs in DigiLocker for quick verification during train/flight checks.",
        ],
    ),
    TransportGuidance(
        city="Bengaluru",
        category="daily_commute",
        title="Commuting Tips for Bengaluru",
        tips=[
            "Prefer Namma Metro for east-west or north-south commutes to avoid peak-hour traffic.",
            "Use BMTC Vayu Vajra buses for reliable, budget-friendly airport transfers.",
        ],
    ),
    TransportGuidance(
        city="Delhi",
        category="daily_commute",
        title="Commuting Tips for Delhi NCR",
        tips=[
            "Get a NCMC / Metro smart card for faster entry and small fare discounts on Delhi Metro.",
            "Use the Airport Express Line for the quickest route between New Delhi Station and IGI Airport T3.",
        ],
    ),
]


def _matches(value: Optional[str], query: Optional[str]) -> bool:
    if not query:
        return True
    if not value:
        return False
    return value.strip().lower() == query.strip().lower()


def get_transportation_records(
    city: Optional[str] = None,
    locality: Optional[str] = None,
) -> List[TransportationRecord]:
    return [
        record
        for record in TRANSPORTATION_DATA
        if _matches(record.city, city) and _matches(record.locality, locality)
    ]


def get_airports(
    city: Optional[str] = None,
    locality: Optional[str] = None,
) -> List[AirportInfo]:
    airports: List[AirportInfo] = []
    for record in TRANSPORTATION_DATA:
        if city and not _matches(record.city, city):
            continue
        for airport in record.airports:
            if locality and not (
                _matches(airport.locality, locality) or _matches(record.locality, locality)
            ):
                continue
            airports.append(airport)
    return airports


def get_cities() -> List[str]:
    return sorted({record.city for record in TRANSPORTATION_DATA})


def get_guidance(
    city: Optional[str] = None,
    category: Optional[str] = None,
) -> List[TransportGuidance]:
    results: List[TransportGuidance] = []
    for item in GUIDANCE_DATA:
        if city and item.city is not None and not _matches(item.city, city):
            continue
        if category and not _matches(item.category, category):
            continue
        results.append(item)
    return results
