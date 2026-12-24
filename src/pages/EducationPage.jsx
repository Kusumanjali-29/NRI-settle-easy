import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CarFront,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  House,
  Info,
  LayoutGrid,
  List,
  MapPin,
  Plane,
  Search,
  ShoppingBag,
  Train,
  X
} from "lucide-react";
import {
  curriculumGuides,
  educationRecords,
  educationStats,
  nriAdmissionChecklist,
  uniqueSorted
} from "../data/educationTransportHelpers";
import "../styles/DirectoryPage.css";

function EducationPage({
  initialQuery = "",
  onNavigateHome,
  onOpenDashboard,
  onOpenHousing,
  onOpenTransportation
}) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [regionFilter, setRegionFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All");
  const [proximityFilter, setProximityFilter] = useState("all");
  const [viewMode, setViewMode] = useState("cards");

  const regions = useMemo(
    () => ["All", ...uniqueSorted(educationRecords.map((item) => item.region))],
    []
  );

  const states = useMemo(() => {
    const base =
      regionFilter === "All"
        ? educationRecords
        : educationRecords.filter((item) => item.region === regionFilter);
    return ["All", ...uniqueSorted(base.map((item) => item.state))];
  }, [regionFilter]);

  const handleRegionChange = (nextRegion) => {
    setRegionFilter(nextRegion);
    setStateFilter("All");
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSchools = useMemo(() => {
    return educationRecords.filter((item) => {
      if (regionFilter !== "All" && item.region !== regionFilter) return false;
      if (stateFilter !== "All" && item.state !== stateFilter) return false;
      if (proximityFilter === "direct" && item.isNearby) return false;
      if (proximityFilter === "nearby" && !item.isNearby) return false;
      if (!normalizedQuery) return true;

      return [
        item.id,
        item.city,
        item.state,
        item.locality,
        item.region,
        item.nearbySchools,
        item.residentialEnvironment,
        item.publicTransport,
        item.nearbyHospitals
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [normalizedQuery, proximityFilter, regionFilter, stateFilter]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    regionFilter !== "All" ||
    stateFilter !== "All" ||
    proximityFilter !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setRegionFilter("All");
    setStateFilter("All");
    setProximityFilter("all");
  };

  return (
    <main className="dir-page">
      <section className="dir-hero" aria-labelledby="education-page-title">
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
                onClick={() => onOpenTransportation("")}
              >
                <CarFront size={14} aria-hidden="true" /> Transportation
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="dir-hero-grid">
            <div className="dir-hero-copy">
              <span className="dir-eyebrow">02 / EDUCATION &amp; SCHOOLS</span>
              <h1 id="education-page-title">
                Schools &amp; Family <em>Education Guide.</em>
              </h1>
              <p className="dir-hero-subtitle">
                Explore featured schools across all 25 curated Indian city
                localities from our relocation dataset, alongside nearby transit
                and family amenities to help returning NRI families shortlist
                the right neighbourhood.
              </p>
            </div>

            <div className="dir-hero-note">
              <Info size={16} aria-hidden="true" />
              <span>
                School listings come directly from the City &amp; Locality Info
                dataset. Verify admission cycles and fees on each school&apos;s
                official website.
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="dir-content">
        <ul className="dir-stats-grid" aria-label="Education dataset summary">
          <li className="dir-stat-item">
            <strong>{educationStats.totalCities}</strong>
            <span>Cities &amp; Localities</span>
          </li>
          <li className="dir-stat-item">
            <strong>{educationStats.totalSchoolMentions}</strong>
            <span>Featured School Mentions</span>
          </li>
          <li className="dir-stat-item">
            <strong>{educationStats.statesCovered}</strong>
            <span>States &amp; UTs Covered</span>
          </li>
          <li className="dir-stat-item">
            <strong>{educationStats.metroConnectedCount}</strong>
            <span>Metro / Rail Localities</span>
          </li>
        </ul>

        <div className="dir-toolbar">
          <search className="dir-search-wrap">
            <Search size={16} className="dir-search-icon" aria-hidden="true" />
            <label htmlFor="education-search" className="visually-hidden">
              Search city, locality, state, or school name
            </label>
            <input
              id="education-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search school, city, locality, or state..."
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

            <div className="dir-segment" role="group" aria-label="Filter by school proximity">
              {[
                { id: "all", label: "All" },
                { id: "direct", label: "In Locality" },
                { id: "nearby", label: "Nearby" }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={proximityFilter === opt.id}
                  className={`dir-segment-btn ${
                    proximityFilter === opt.id ? "is-active" : ""
                  }`}
                  onClick={() => setProximityFilter(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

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
            Showing {filteredSchools.length} of {educationRecords.length} localities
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

        {filteredSchools.length === 0 ? (
          <div className="dir-empty">
            <p>No schools or cities match your current search or filter.</p>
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
            {filteredSchools.map((item) => (
              <li key={item.id}>
                <article className="dir-card">
                  <div className="dir-card-head">
                    <div>
                      <div className="dir-badges">
                        <span className="dir-id">{item.id}</span>
                        <span className="dir-tag">{item.region}</span>
                        <span
                          className={`dir-tag ${
                            item.isNearby ? "dir-tag--gold" : "dir-tag--navy"
                          }`}
                        >
                          {item.proximityLabel}
                        </span>
                      </div>
                      <h2>
                        {item.city} — <em>{item.locality}</em>
                      </h2>
                      <p className="dir-card-location">
                        <MapPin size={13} aria-hidden="true" /> {item.state}
                      </p>
                    </div>
                  </div>

                  <div className="dir-chips-block">
                    <span className="dir-chips-label">
                      <GraduationCap size={14} aria-hidden="true" /> Featured Nearby Schools
                    </span>
                    <ul className="dir-chip-list">
                      {item.schoolNames.map((school) => (
                        <li key={school} className="dir-chip">
                          {school}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="dir-card-env">{item.residentialEnvironment}</p>

                  <dl className="dir-details">
                    <div>
                      <dt>
                        <Train size={13} aria-hidden="true" /> School Commute &amp; Transit
                      </dt>
                      <dd>{item.publicTransport}</dd>
                    </div>
                    <div>
                      <dt>
                        <HeartPulse size={13} aria-hidden="true" /> Nearby Hospitals
                      </dt>
                      <dd>{item.nearbyHospitals}</dd>
                    </div>
                    <div>
                      <dt>
                        <ShoppingBag size={13} aria-hidden="true" /> Family Retail &amp; Malls
                      </dt>
                      <dd>{item.supermarketsAndMalls}</dd>
                    </div>
                    <div>
                      <dt>
                        <Plane size={13} aria-hidden="true" /> Airport Access
                      </dt>
                      <dd>{item.airportConnectivity}</dd>
                    </div>
                  </dl>

                  <div className="dir-card-footer">
                    <button
                      type="button"
                      className="dir-card-btn dir-card-btn--subtle"
                      onClick={() => onOpenTransportation(item.city)}
                    >
                      <CarFront size={14} aria-hidden="true" /> View {item.city} Transport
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
            aria-labelledby="education-table-caption"
            className="dir-table-wrapper"
          >
            <table className="dir-table dir-table--education">
              <caption id="education-table-caption" className="visually-hidden">
                Featured schools across 25 Indian cities and localities
              </caption>
              <thead>
                <tr>
                  <th scope="col">City &amp; Locality</th>
                  <th scope="col">Featured Schools</th>
                  <th scope="col">Listing</th>
                  <th scope="col">Region</th>
                  <th scope="col">Public Transport</th>
                  <th scope="col">Nearby Hospitals</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSchools.map((item) => (
                  <tr key={item.id}>
                    <th scope="row">
                      <span className="dir-id">{item.id}</span>
                      <strong>{item.city}</strong>
                      <span className="dir-table-sub">
                        {item.locality}, {item.state}
                      </span>
                    </th>
                    <td>
                      <strong>{item.schoolNames.join(" · ")}</strong>
                    </td>
                    <td>
                      <span
                        className={`dir-tag ${
                          item.isNearby ? "dir-tag--gold" : "dir-tag--navy"
                        }`}
                      >
                        {item.proximityLabel}
                      </span>
                    </td>
                    <td>{item.region}</td>
                    <td>{item.publicTransport}</td>
                    <td>{item.nearbyHospitals}</td>
                    <td>
                      <button
                        type="button"
                        className="dir-card-btn dir-card-btn--subtle"
                        onClick={() => onOpenTransportation(item.city)}
                      >
                        Transport <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CURRICULUM & ADMISSION GUIDE */}
        <section
          className="dir-guide-section"
          aria-labelledby="curriculum-guide-heading"
        >
          <div className="dir-guide-header">
            <div>
              <span className="section-number">GENERAL NRI GUIDANCE</span>
              <h2 id="curriculum-guide-heading">
                Common Curriculum <em>Boards in India.</em>
              </h2>
            </div>
            <p>
              Overview of major school boards returning NRI families typically
              compare when shortlisting schools. Confirm which boards each
              school offers directly.
            </p>
          </div>

          <div className="dir-guide-grid">
            {curriculumGuides.map((board) => (
              <article key={board.id} className="dir-guide-card">
                <span className="dir-tag dir-tag--gold">{board.name}</span>
                <h3>{board.fullName}</h3>
                <p>{board.overview}</p>
                <p className="dir-guide-meta">{board.bestFor}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="dir-guide-section"
          aria-labelledby="admission-docs-heading"
        >
          <div className="dir-guide-header">
            <div>
              <span className="section-number">ADMISSION PREPARATION</span>
              <h2 id="admission-docs-heading">
                Documents Commonly <em>Requested.</em>
              </h2>
            </div>
            <p>
              Schools vary in their requirements, especially for mid-year
              transfers. Keeping these documents ready speeds up applications.
            </p>
          </div>

          <div className="dir-accordion-list">
            {nriAdmissionChecklist.map((entry) => (
              <details key={entry.title} className="dir-accordion">
                <summary>{entry.title}</summary>
                <p>{entry.detail}</p>
              </details>
            ))}
          </div>

          <p className="dir-disclaimer">
            Data note: Featured school names and locality overviews on this page
            are sourced from the project&apos;s City &amp; Locality Info workbook.
            Curriculum guides and admission document notes are general reference
            information for returning NRI families.
          </p>
        </section>
      </div>
    </main>
  );
}

export default EducationPage;
