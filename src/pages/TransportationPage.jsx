import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  ExternalLink,
  GraduationCap,
  House,
  Info,
  LayoutGrid,
  List,
  MapPin,
  Plane,
  Search,
  Train,
  X
} from "lucide-react";
import {
  mobilityGuidance,
  transportationRecords,
  transportationStats,
  uniqueAirportHubs,
  uniqueSorted
} from "../data/educationTransportHelpers";
import "../styles/DirectoryPage.css";

function TransportationPage({
  initialQuery = "",
  onNavigateHome,
  onOpenDashboard,
  onOpenHousing,
  onOpenEducation
}) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [transitFilter, setTransitFilter] = useState("all");
  const [regionFilter, setRegionFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All");
  const [viewMode, setViewMode] = useState("cards");

  const regions = useMemo(
    () => ["All", ...uniqueSorted(transportationRecords.map((item) => item.region))],
    []
  );

  const states = useMemo(() => {
    const base =
      regionFilter === "All"
        ? transportationRecords
        : transportationRecords.filter((item) => item.region === regionFilter);
    return ["All", ...uniqueSorted(base.map((item) => item.state))];
  }, [regionFilter]);

  const handleRegionChange = (nextRegion) => {
    setRegionFilter(nextRegion);
    setStateFilter("All");
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTransport = useMemo(() => {
    return transportationRecords.filter((item) => {
      if (regionFilter !== "All" && item.region !== regionFilter) return false;
      if (stateFilter !== "All" && item.state !== stateFilter) return false;
      if (transitFilter !== "all" && item.transitCategory !== transitFilter) {
        return false;
      }
      if (!normalizedQuery) return true;

      return [
        item.id,
        item.city,
        item.state,
        item.locality,
        item.region,
        item.publicTransport,
        item.airportConnectivity,
        item.nearbyEmploymentHubs,
        item.transitModes.join(" "),
        item.airportCodes.join(" ")
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [normalizedQuery, regionFilter, stateFilter, transitFilter]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    regionFilter !== "All" ||
    stateFilter !== "All" ||
    transitFilter !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setRegionFilter("All");
    setStateFilter("All");
    setTransitFilter("all");
  };

  return (
    <main className="dir-page">
      <section className="dir-hero" aria-labelledby="transport-page-title">
        <div className="dir-hero-inner">
          <div className="dir-breadcrumb">
            <div className="dir-back-group">
              <button
                type="button"
                className="dir-nav-pill"
                onClick={onOpenDashboard}
              >
                <ArrowLeft size={14} aria-hidden="true" /> Dashboard
              </button>
              <button
                type="button"
                className="dir-nav-pill"
                onClick={onNavigateHome}
              >
                <House size={14} aria-hidden="true" /> Home
              </button>
            </div>

            <div className="dir-back-group">
              <button
                type="button"
                className="dir-nav-pill"
                onClick={onOpenHousing}
              >
                Housing Hub
              </button>
              <button
                type="button"
                className="dir-nav-pill dir-nav-pill--accent"
                onClick={() => onOpenEducation("")}
              >
                <GraduationCap size={14} aria-hidden="true" /> Education
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="dir-hero-grid">
            <div className="dir-hero-copy">
              <span className="dir-eyebrow">03 / TRANSPORTATION &amp; CONNECTIVITY</span>
              <h1 id="transport-page-title">
                Transit, Airports &amp; <em>City Mobility.</em>
              </h1>
              <p className="dir-hero-subtitle">
                Compare public transport options, international airport access,
                and nearby employment hub corridors across 25 Indian city
                localities from our relocation dataset.
              </p>
            </div>

            <div className="dir-hero-note">
              <Info size={16} aria-hidden="true" />
              <span>
                Transit and airport details come directly from the City &amp;
                Locality Info dataset. Check official city transit portals for
                current routes and timings.
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="dir-content">
        <ul className="dir-stats-grid" aria-label="Transportation dataset summary">
          <li className="dir-stat-item">
            <strong>{transportationStats.totalCities}</strong>
            <span>Cities Covered</span>
          </li>
          <li className="dir-stat-item">
            <strong>{transportationStats.metroRailCount}</strong>
            <span>Metro / Rail Localities</span>
          </li>
          <li className="dir-stat-item">
            <strong>{transportationStats.brtsCount}</strong>
            <span>BRTS Corridors</span>
          </li>
          <li className="dir-stat-item">
            <strong>{transportationStats.uniqueAirportCodes}</strong>
            <span>Airport Codes Referenced</span>
          </li>
        </ul>

        <div className="dir-toolbar">
          <search className="dir-search-wrap">
            <Search size={16} className="dir-search-icon" aria-hidden="true" />
            <label htmlFor="transport-search" className="visually-hidden">
              Search city, transit option, airport code, or employment hub
            </label>
            <input
              id="transport-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city, metro, airport code (e.g. BLR, DEL)..."
              className="dir-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="dir-clear-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </search>

          <div className="dir-filters">
            <div className="dir-segment" role="group" aria-label="Filter by transit mode">
              {[
                { id: "all", label: "All" },
                { id: "metro", label: "Metro / Rail" },
                { id: "brts", label: "BRTS" },
                { id: "bus", label: "Bus / Road" }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={transitFilter === opt.id}
                  className={`dir-segment-btn ${
                    transitFilter === opt.id ? "is-active" : ""
                  }`}
                  onClick={() => setTransitFilter(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter by region"
              value={regionFilter}
              onChange={(e) => handleRegionChange(e.target.value)}
              className="dir-select"
            >
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region === "All" ? "All Regions" : `${region} India`}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by state"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="dir-select"
            >
              {states.map((state) => (
                <option key={state} value={state}>
                  {state === "All" ? "All States" : state}
                </option>
              ))}
            </select>

            <div className="dir-segment" role="group" aria-label="Switch layout view">
              <button
                type="button"
                aria-pressed={viewMode === "cards"}
                className={`dir-segment-btn ${
                  viewMode === "cards" ? "is-active" : ""
                }`}
                onClick={() => setViewMode("cards")}
              >
                <LayoutGrid size={14} aria-hidden="true" /> Cards
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "table"}
                className={`dir-segment-btn ${
                  viewMode === "table" ? "is-active" : ""
                }`}
                onClick={() => setViewMode("table")}
              >
                <List size={14} aria-hidden="true" /> Table
              </button>
            </div>
          </div>
        </div>

        <div className="dir-meta-bar">
          <span className="dir-result-count" aria-live="polite">
            Showing {filteredTransport.length} of {transportationRecords.length} localities
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              className="dir-reset-inline"
              onClick={resetFilters}
            >
              Reset all filters
            </button>
          )}
        </div>

        {filteredTransport.length === 0 ? (
          <div className="dir-empty">
            <p>No transport options match your current search or filter.</p>
            <button
              type="button"
              className="dir-reset-btn"
              onClick={resetFilters}
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === "cards" ? (
          <ul className="dir-card-grid">
            {filteredTransport.map((item) => (
              <li key={item.id}>
                <article className="dir-card">
                  <div className="dir-card-head">
                    <div>
                      <div className="dir-badges">
                        <span className="dir-id">{item.id}</span>
                        <span className="dir-tag">{item.region}</span>
                        {item.transitModes.map((mode) => (
                          <span
                            key={mode}
                            className={`dir-tag ${
                              mode.includes("Metro") || mode === "Local Rail"
                                ? "dir-tag--navy"
                                : "dir-tag--gold"
                            }`}
                          >
                            {mode}
                          </span>
                        ))}
                      </div>
                      <h2>
                        {item.city} — <em>{item.locality}</em>
                      </h2>
                      <p className="dir-card-location">
                        <MapPin size={13} aria-hidden="true" /> {item.state}
                      </p>
                    </div>
                  </div>

                  <div className="dir-airport-banner">
                    <div className="dir-airport-info">
                      <span>
                        <Plane size={13} aria-hidden="true" /> Airport Connectivity
                      </span>
                      <strong>{item.airportConnectivity}</strong>
                    </div>
                    {item.airportCodes.length > 0 && (
                      <div className="dir-iata-codes">
                        {item.airportCodes.map((code) => (
                          <span key={code} className="dir-iata-badge">
                            {code}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="dir-chips-block">
                    <span className="dir-chips-label">
                      <Train size={14} aria-hidden="true" /> Public Transport Options
                    </span>
                    <ul className="dir-chip-list">
                      {item.transitOptions.map((opt) => (
                        <li key={opt} className="dir-chip">
                          {opt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <dl className="dir-details">
                    <div>
                      <dt>
                        <Briefcase size={13} aria-hidden="true" /> Employment Hubs
                      </dt>
                      <dd>{item.nearbyEmploymentHubs}</dd>
                    </div>
                    <div>
                      <dt>
                        <GraduationCap size={13} aria-hidden="true" /> Nearby Schools
                      </dt>
                      <dd>{item.nearbySchools}</dd>
                    </div>
                  </dl>

                  <div className="dir-card-footer">
                    <button
                      type="button"
                      className="dir-card-btn dir-card-btn--subtle"
                      onClick={() => onOpenEducation(item.city)}
                    >
                      <GraduationCap size={14} aria-hidden="true" /> View {item.city} Schools
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </button>

                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dir-card-link"
                      aria-label={`View locality overview for ${item.locality}, ${item.city}`}
                    >
                      Locality Source <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="transport-table-caption"
            className="dir-table-wrapper"
          >
            <table className="dir-table dir-table--transport">
              <caption id="transport-table-caption" className="visually-hidden">
                Public transport options and airport connectivity across 25 Indian cities
              </caption>
              <thead>
                <tr>
                  <th scope="col">City &amp; Locality</th>
                  <th scope="col">Public Transport</th>
                  <th scope="col">Mode</th>
                  <th scope="col">Airport</th>
                  <th scope="col">Employment Hubs</th>
                  <th scope="col">Region</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransport.map((item) => (
                  <tr key={item.id}>
                    <th scope="row">
                      <span className="dir-id">{item.id}</span>
                      <strong>{item.city}</strong>
                      <span className="dir-table-sub">
                        {item.locality}, {item.state}
                      </span>
                    </th>
                    <td>{item.publicTransport}</td>
                    <td>
                      <span
                        className={`dir-tag ${
                          item.transitCategory === "metro"
                            ? "dir-tag--navy"
                            : "dir-tag--gold"
                        }`}
                      >
                        {item.transitCategory === "metro"
                          ? "Metro / Rail"
                          : item.transitCategory === "brts"
                            ? "BRTS"
                            : "Bus / Road"}
                      </span>
                    </td>
                    <td>
                      <strong>{item.airportConnectivity}</strong>
                    </td>
                    <td>{item.nearbyEmploymentHubs}</td>
                    <td>{item.region}</td>
                    <td>
                      <button
                        type="button"
                        className="dir-card-btn dir-card-btn--subtle"
                        onClick={() => onOpenEducation(item.city)}
                      >
                        Schools <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* AIRPORT QUICK REFERENCE */}
        <section
          className="dir-guide-section"
          aria-labelledby="airport-hubs-heading"
        >
          <div className="dir-guide-header">
            <div>
              <span className="section-number">AIRPORT QUICK REFERENCE</span>
              <h2 id="airport-hubs-heading">
                Airport Codes Across <em>25 Cities.</em>
              </h2>
            </div>
            <p>
              Select an airport code to filter the directory above and inspect
              localities served by that gateway (for example, DEL serves Delhi,
              Noida, and Gurugram).
            </p>
          </div>

          <ul className="dir-airport-grid">
            {uniqueAirportHubs.map((hub) => (
              <li key={hub.code} className="dir-airport-tile">
                <div className="dir-airport-tile-top">
                  <span className="dir-iata-badge">{hub.code}</span>
                  <button
                    type="button"
                    className="dir-card-btn dir-card-btn--subtle"
                    onClick={() => {
                      setTransitFilter("all");
                      setRegionFilter("All");
                      setStateFilter("All");
                      setSearchQuery(hub.code);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    aria-label={`Filter transportation by airport code ${hub.code}`}
                  >
                    Filter <ArrowUpRight size={12} aria-hidden="true" />
                  </button>
                </div>
                <strong>{hub.airportName}</strong>
                <span>Served: {hub.cities.join(", ")}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* PRACTICAL MOBILITY TIPS */}
        <section
          className="dir-guide-section"
          aria-labelledby="mobility-tips-heading"
        >
          <div className="dir-guide-header">
            <div>
              <span className="section-number">GENERAL RELOCATION TIPS</span>
              <h2 id="mobility-tips-heading">
                Getting Around After <em>Landing in India.</em>
              </h2>
            </div>
            <p>
              Practical reminders for returning NRIs arranging airport pickups,
              daily commuting, and driving permits.
            </p>
          </div>

          <div className="dir-accordion-list">
            {mobilityGuidance.map((item) => (
              <details key={item.title} className="dir-accordion">
                <summary>{item.title}</summary>
                <p>{item.detail}</p>
              </details>
            ))}
          </div>

          <p className="dir-disclaimer">
            Data note: Public transport, airport connectivity, and employment
            hub listings are sourced directly from the project&apos;s City &amp;
            Locality Info workbook. Arrival and mobility tips are general
            guidance for returning NRIs.
          </p>
        </section>
      </div>
    </main>
  );
}

export default TransportationPage;
