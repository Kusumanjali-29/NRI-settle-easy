import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Briefcase,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Home as HomeIcon,
  LayoutGrid,
  LogIn,
  LogOut,
  Plane,
  Search,
  ShoppingBag,
  Train,
  X
} from "lucide-react";
import { housingTabs, services } from "../data/services";
import {
  formatINCompact,
  formatINR,
  homeSetupServices,
  localities,
  nriHousingServices,
  purchaseProperties,
  rentalProperties,
  researchSources
} from "../data/relocationData";
import "../styles/Dashboard.css";

const uniqueSorted = (values) =>
  Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));

function Dashboard({
  user,
  activeSection = "overview",
  housingTab = "localities",
  onSelectSection,
  onSelectHousingTab,
  onNavigateHome,
  onLoginClick,
  onLogout
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("All");
  const [bhkFilter, setBhkFilter] = useState("All");
  const [furnishingFilter, setFurnishingFilter] = useState("All");
  const [mgmtGroup, setMgmtGroup] = useState("all");
  const [setupCategory, setSetupCategory] = useState("All");
  const [sourceCategory, setSourceCategory] = useState("All");

  const firstName = user?.fullName?.trim().split(/\s+/)[0];
  const currentService = services.find((item) => item.id === activeSection);
  const currentHousingTab = housingTabs.find((tab) => tab.id === housingTab) || housingTabs[0];
  const isHousingView = activeSection === "housing";

  const states = useMemo(
    () => ["All", ...uniqueSorted(localities.map((item) => item.state))],
    []
  );
  const bhkOptions = useMemo(
    () => ["All", ...uniqueSorted(rentalProperties.map((item) => item.bhk))],
    []
  );
  const furnishingOptions = useMemo(
    () => [
      "All",
      ...uniqueSorted(rentalProperties.map((item) => item.furnishing))
    ],
    []
  );
  const setupCategories = useMemo(
    () => ["All", ...uniqueSorted(homeSetupServices.map((item) => item.category))],
    []
  );
  const sourceCategories = useMemo(
    () => ["All", ...uniqueSorted(researchSources.map((item) => item.category))],
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredLocalities = useMemo(() => {
    return localities.filter((item) => {
      const matchesState = stateFilter === "All" || item.state === stateFilter;
      if (!matchesState) return false;
      if (!normalizedQuery) return true;
      return [
        item.id,
        item.city,
        item.state,
        item.locality,
        item.residentialEnvironment,
        item.propertyTypesAvailable,
        item.nearbyHospitals,
        item.nearbySchools,
        item.publicTransport,
        item.nearbyEmploymentHubs
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [normalizedQuery, stateFilter]);

  const filteredRentals = useMemo(() => {
    return rentalProperties.filter((item) => {
      if (bhkFilter !== "All" && item.bhk !== bhkFilter) return false;
      if (furnishingFilter !== "All" && item.furnishing !== furnishingFilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return [item.id, item.city, item.locality, item.propertyType, item.bhk]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [bhkFilter, furnishingFilter, normalizedQuery]);

  const filteredPurchases = useMemo(() => {
    return purchaseProperties.filter((item) => {
      if (bhkFilter !== "All" && item.bhk !== bhkFilter) return false;
      if (furnishingFilter !== "All" && item.furnishing !== furnishingFilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return [item.id, item.city, item.locality, item.propertyType, item.bhk]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [bhkFilter, furnishingFilter, normalizedQuery]);

  const filteredMgmt = useMemo(() => {
    return nriHousingServices.filter((item) => {
      if (mgmtGroup !== "all" && item.typeGroup !== mgmtGroup) return false;
      if (!normalizedQuery) return true;
      return [
        item.id,
        item.providerName,
        item.category,
        item.citiesCovered,
        item.keyServices,
        item.documentationAssistance
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [mgmtGroup, normalizedQuery]);

  const filteredSetup = useMemo(() => {
    return homeSetupServices.filter((item) => {
      if (setupCategory !== "All" && item.category !== setupCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return [
        item.id,
        item.providerName,
        item.category,
        item.citiesCovered,
        item.servicesOffered
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [normalizedQuery, setupCategory]);

  const filteredSources = useMemo(() => {
    return researchSources.filter((item) => {
      if (sourceCategory !== "All" && item.category !== sourceCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return [item.id, item.name, item.category, item.coverage]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [normalizedQuery, sourceCategory]);

  const switchSection = (e, nextSection) => {
    if (e) e.preventDefault();
    setSearchQuery("");
    if (onSelectSection) {
      onSelectSection(nextSection);
    }
  };

  const switchHousingTab = (tabId) => {
    setSearchQuery("");
    if (onSelectHousingTab) {
      onSelectHousingTab(tabId);
    }
  };

  const openRelatedHousingTab = (tabId) => {
    setSearchQuery("");
    if (onSelectHousingTab) {
      onSelectHousingTab(tabId);
    }
    if (onSelectSection) {
      onSelectSection("housing");
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setStateFilter("All");
    setBhkFilter("All");
    setFurnishingFilter("All");
    setMgmtGroup("all");
    setSetupCategory("All");
    setSourceCategory("All");
  };

  const handleHomeClick = (e) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  const summaryStats = [
    { value: localities.length, label: "Cities & Localities" },
    { value: rentalProperties.length, label: "Rental Benchmarks" },
    { value: purchaseProperties.length, label: "Purchase Markets" },
    { value: nriHousingServices.length, label: "NRI Mgmt & Portals" },
    { value: homeSetupServices.length, label: "Home Setup Services" },
    { value: researchSources.length, label: "Verified Sources" }
  ];

  const renderSearchBar = (placeholder, extraControls, resultCount, totalCount) => (
    <div className="dashboard-toolbar">
      <search className="dashboard-search-wrap">
        <Search size={16} className="dashboard-search-icon" aria-hidden="true" />
        <label htmlFor="dashboard-search" className="visually-hidden">
          {placeholder}
        </label>
        <input
          id="dashboard-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={placeholder}
          className="dashboard-search-input"
        />
        {searchQuery && (
          <button
            type="button"
            className="dashboard-clear-btn"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
          >
            <X size={14} aria-hidden="true" />
          </button>
        )}
      </search>

      <div className="dashboard-filter-group">
        {extraControls}
        <span className="dashboard-result-count" aria-live="polite">
          Showing {resultCount} of {totalCount}
        </span>
      </div>
    </div>
  );

  const renderEmptyState = () => (
    <div className="dashboard-empty">
      <p>No records match your current search or filter.</p>
      <button type="button" className="dashboard-reset-btn" onClick={resetFilters}>
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
        <div className="dashboard-sidebar-header">
          <span className="dashboard-sidebar-label">USER PORTAL</span>
          <p className="dashboard-sidebar-title">Navigation</p>
        </div>

        <nav className="dashboard-nav" aria-label="Dashboard services">
          <ul className="dashboard-nav-list">
            <li>
              <a
                href="#dashboard"
                className={`dashboard-nav-link ${
                  activeSection === "overview" ? "is-active" : ""
                }`}
                aria-current={activeSection === "overview" ? "page" : undefined}
                onClick={(e) => switchSection(e, "overview")}
              >
                <LayoutGrid size={17} strokeWidth={1.6} aria-hidden="true" />
                <span>All Services</span>
              </a>
            </li>
          </ul>

          <p className="dashboard-nav-group-label" id="dashboard-services-nav">
            Main Services
          </p>
          <ul
            className="dashboard-nav-list"
            aria-labelledby="dashboard-services-nav"
          >
            {services.map((service) => {
              const Icon = service.icon;
              const isActive = activeSection === service.id;
              return (
                <li key={service.id}>
                  <a
                    href={service.href}
                    className={`dashboard-nav-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => switchSection(e, service.id)}
                  >
                    <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                    <span className="dashboard-nav-text">{service.title}</span>
                    {service.status === "live" ? (
                      <span className="dashboard-nav-count">Live</span>
                    ) : (
                      <span className="dashboard-nav-soon">Soon</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="dashboard-sidebar-footer">
          <a
            href="#home"
            className="dashboard-utility-link"
            onClick={handleHomeClick}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          {user ? (
            <button
              type="button"
              className="dashboard-utility-btn"
              onClick={onLogout}
            >
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              className="dashboard-utility-btn"
              onClick={onLoginClick}
            >
              <LogIn size={16} aria-hidden="true" />
              <span>Log In</span>
            </button>
          )}
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header-top">
            <div>
              <span className="eyebrow dashboard-eyebrow">
                <span aria-hidden="true"></span>{" "}
                {currentService
                  ? `${currentService.number} / ${currentService.badge.toUpperCase()}`
                  : "USER DASHBOARD"}
              </span>
              <h1>
                {currentService ? (
                  currentService.title
                ) : firstName ? (
                  <>
                    Welcome back, <em>{firstName}.</em>
                  </>
                ) : (
                  <>
                    Your Relocation <em>Dashboard.</em>
                  </>
                )}
              </h1>
              <p className="dashboard-subtitle">
                {isHousingView
                  ? currentHousingTab.description
                  : currentService
                    ? currentService.description
                    : "Your central hub for moving back to India. Access live housing, education, and transportation data across 25 cities and navigate directly to every NRI Settle Easy service."}
              </p>
            </div>

            {currentService && (
              <button
                type="button"
                className="dashboard-back-overview"
                onClick={(e) => switchSection(e, "overview")}
              >
                <ArrowLeft size={15} aria-hidden="true" /> All Services
              </button>
            )}
          </div>
        </header>

        {/* OVERVIEW */}
        {activeSection === "overview" && (
          <>
            <section
              className="dashboard-services"
              id="services-overview"
              aria-labelledby="services-overview-heading"
            >
              <div className="dashboard-section-heading">
                <div>
                  <span className="section-number">MAIN SERVICES</span>
                  <h2 id="services-overview-heading">
                    Everything you need. <em>All in one place.</em>
                  </h2>
                </div>
                <p className="dashboard-service-count">
                  {services.length} Core Services
                </p>
              </div>

              <ul className="dashboard-services-grid">
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <li key={service.id} className="dashboard-service-item">
                      <a
                        href={service.href}
                        className="dashboard-service-card-link"
                        onClick={(e) => switchSection(e, service.id)}
                      >
                        <article className="dashboard-service-card">
                          <div className="dashboard-card-top">
                            <span className="dashboard-card-number">
                              {service.number} · {service.badge}
                            </span>
                            <Icon
                              size={26}
                              strokeWidth={1.4}
                              aria-hidden="true"
                            />
                          </div>

                          <h3>{service.title}</h3>
                          <p>{service.description}</p>

                          <span className="dashboard-card-action">
                            {service.link}
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </span>
                        </article>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section
              className="dashboard-housing-snapshot"
              aria-labelledby="housing-data-summary-heading"
            >
              <div className="dashboard-section-heading">
                <div>
                  <span className="section-number">HOUSING DATA INCLUDED</span>
                  <h2 id="housing-data-summary-heading">
                    25 Indian cities. <em>Ready to explore.</em>
                  </h2>
                </div>
                <button
                  type="button"
                  className="dashboard-back-overview"
                  onClick={(e) => switchSection(e, "housing")}
                >
                  Open Housing Hub <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
              <ul className="dashboard-stats-grid" aria-label="Housing dataset summary">
                {summaryStats.map((stat) => (
                  <li key={stat.label} className="dashboard-stat-item">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {/* HOUSING HUB SUB-NAVIGATION */}
        {isHousingView && (
          <nav className="housing-tabs" aria-label="Housing data sections">
            <ul className="housing-tabs-list">
              {housingTabs.map((tab) => {
                const TabIcon = tab.icon;
                const isActiveTab = housingTab === tab.id;
                return (
                  <li key={tab.id}>
                    <button
                      type="button"
                      className={`housing-tab-btn ${isActiveTab ? "is-active" : ""}`}
                      aria-current={isActiveTab ? "true" : undefined}
                      onClick={() => switchHousingTab(tab.id)}
                    >
                      <TabIcon size={15} aria-hidden="true" />
                      <span>{tab.label}</span>
                      <span className="housing-tab-count">{tab.count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {/* PLANNED TEAM MODULES */}
        {currentService && currentService.status === "planned" && (
          <section className="planned-module-card" aria-label={currentService.title}>
            <span className="status-pill status-pill--gold">
              Planned Phase · Ready for Integration
            </span>
            <h2>{currentService.title} module is coming soon.</h2>
            <p>
              This section is part of the NRI Settle Easy roadmap and is ready
              to be connected as the team builds out each service module and
              backend integration.
            </p>
            <div className="planned-module-actions">
              {currentService.relatedHousingTab && (
                <button
                  type="button"
                  className="data-ext-link data-ext-link--primary"
                  onClick={() => openRelatedHousingTab(currentService.relatedHousingTab)}
                >
                  {currentService.relatedLabel}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                className="dashboard-back-overview"
                onClick={(e) => switchSection(e, "overview")}
              >
                <ArrowLeft size={15} aria-hidden="true" /> Back to All Services
              </button>
            </div>
          </section>
        )}

        {/* CITY & LOCALITY INFO */}
        {isHousingView && housingTab === "localities" && (
          <section aria-label="City and locality directory">
            {renderSearchBar(
              "Search city, locality, school, hospital, or IT hub...",
              <select
                aria-label="Filter by state"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="dashboard-select"
              >
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state === "All" ? "All States" : state}
                  </option>
                ))}
              </select>,
              filteredLocalities.length,
              localities.length
            )}

            {filteredLocalities.length === 0 ? (
              renderEmptyState()
            ) : (
              <ul className="data-card-grid">
                {filteredLocalities.map((item) => (
                  <li key={item.id}>
                    <article className="data-card">
                      <div className="data-card-header">
                        <div>
                          <span className="data-id-badge">{item.id}</span>
                          <h2>
                            {item.city} — <em>{item.locality}</em>
                          </h2>
                          <p className="data-card-sub">{item.state}</p>
                        </div>
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="data-ext-link"
                          aria-label={`View source overview for ${item.locality}, ${item.city}`}
                        >
                          Source <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      </div>

                      <p className="data-card-env">{item.residentialEnvironment}</p>

                      <dl className="data-details-grid">
                        <div>
                          <dt>
                            <HomeIcon size={14} aria-hidden="true" /> Property Types
                          </dt>
                          <dd>{item.propertyTypesAvailable}</dd>
                        </div>
                        <div>
                          <dt>
                            <HeartPulse size={14} aria-hidden="true" /> Hospitals
                          </dt>
                          <dd>{item.nearbyHospitals}</dd>
                        </div>
                        <div>
                          <dt>
                            <GraduationCap size={14} aria-hidden="true" /> Schools
                          </dt>
                          <dd>{item.nearbySchools}</dd>
                        </div>
                        <div>
                          <dt>
                            <ShoppingBag size={14} aria-hidden="true" /> Malls & Retail
                          </dt>
                          <dd>{item.supermarketsAndMalls}</dd>
                        </div>
                        <div>
                          <dt>
                            <Train size={14} aria-hidden="true" /> Public Transport
                          </dt>
                          <dd>{item.publicTransport}</dd>
                        </div>
                        <div>
                          <dt>
                            <Plane size={14} aria-hidden="true" /> Airport
                          </dt>
                          <dd>{item.airportConnectivity}</dd>
                        </div>
                        <div className="data-detail-full">
                          <dt>
                            <Briefcase size={14} aria-hidden="true" /> Employment Hubs
                          </dt>
                          <dd>{item.nearbyEmploymentHubs}</dd>
                        </div>
                      </dl>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* RENTAL PROPERTIES */}
        {isHousingView && housingTab === "rentals" && (
          <section aria-label="Rental property details">
            {renderSearchBar(
              "Search city, locality, or property type...",
              <>
                <select
                  aria-label="Filter by BHK"
                  value={bhkFilter}
                  onChange={(e) => setBhkFilter(e.target.value)}
                  className="dashboard-select"
                >
                  {bhkOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === "All" ? "All BHK" : opt}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by furnishing"
                  value={furnishingFilter}
                  onChange={(e) => setFurnishingFilter(e.target.value)}
                  className="dashboard-select"
                >
                  {furnishingOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === "All" ? "All Furnishing" : opt}
                    </option>
                  ))}
                </select>
              </>,
              filteredRentals.length,
              rentalProperties.length
            )}

            {filteredRentals.length === 0 ? (
              renderEmptyState()
            ) : (
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="rentals-table-caption"
                className="data-table-wrapper"
              >
                <table className="data-table data-table--rentals">
                  <caption id="rentals-table-caption" className="visually-hidden">
                    Rental property benchmark details across 25 Indian cities
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">City &amp; Locality</th>
                      <th scope="col">Type &amp; BHK</th>
                      <th scope="col">Furnishing</th>
                      <th scope="col">Area</th>
                      <th scope="col">Monthly Rent</th>
                      <th scope="col">Deposit</th>
                      <th scope="col">Maintenance</th>
                      <th scope="col">Parking &amp; Enquiry</th>
                      <th scope="col">Portal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRentals.map((item) => (
                      <tr key={item.id}>
                        <th scope="row">
                          <span className="table-id">{item.id}</span>
                          <strong>{item.city}</strong>
                          <span className="table-sub">{item.locality}</span>
                        </th>
                        <td>
                          <strong>{item.bhk}</strong>
                          <span className="table-sub">{item.propertyType}</span>
                        </td>
                        <td>
                          <span className="status-pill">{item.furnishing}</span>
                        </td>
                        <td>{item.area}</td>
                        <td className="price-cell">{formatINR(item.monthlyRent)}</td>
                        <td>{formatINR(item.deposit)}</td>
                        <td>{formatINR(item.maintenance)}</td>
                        <td>
                          <span>{item.parking}</span>
                          <span className="table-sub">{item.nriOnlineEnquiry}</span>
                        </td>
                        <td>
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="data-ext-link"
                            aria-label={`View rental source for ${item.locality}, ${item.city}`}
                          >
                            View <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* PROPERTY PURCHASE DETAILS */}
        {isHousingView && housingTab === "purchase" && (
          <section aria-label="Property purchase details">
            {renderSearchBar(
              "Search city, locality, or property type...",
              <>
                <select
                  aria-label="Filter by BHK"
                  value={bhkFilter}
                  onChange={(e) => setBhkFilter(e.target.value)}
                  className="dashboard-select"
                >
                  {bhkOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === "All" ? "All BHK" : opt}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by furnishing"
                  value={furnishingFilter}
                  onChange={(e) => setFurnishingFilter(e.target.value)}
                  className="dashboard-select"
                >
                  {furnishingOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === "All" ? "All Furnishing" : opt}
                    </option>
                  ))}
                </select>
              </>,
              filteredPurchases.length,
              purchaseProperties.length
            )}

            {filteredPurchases.length === 0 ? (
              renderEmptyState()
            ) : (
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="purchase-table-caption"
                className="data-table-wrapper"
              >
                <table className="data-table data-table--purchase">
                  <caption id="purchase-table-caption" className="visually-hidden">
                    Property purchase price benchmarks and RERA portals across 25 Indian cities
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">City &amp; Locality</th>
                      <th scope="col">Type &amp; BHK</th>
                      <th scope="col">Furnishing</th>
                      <th scope="col">Area</th>
                      <th scope="col">Price / sq.ft.</th>
                      <th scope="col">Est. Price</th>
                      <th scope="col">Maintenance</th>
                      <th scope="col">RERA Portal</th>
                      <th scope="col">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPurchases.map((item) => (
                      <tr key={item.id}>
                        <th scope="row">
                          <span className="table-id">{item.id}</span>
                          <strong>{item.city}</strong>
                          <span className="table-sub">{item.locality}</span>
                        </th>
                        <td>
                          <strong>{item.bhk}</strong>
                          <span className="table-sub">{item.propertyType}</span>
                        </td>
                        <td>
                          <span className="status-pill">{item.furnishing}</span>
                        </td>
                        <td>{item.area}</td>
                        <td className="price-cell">{formatINR(item.pricePerSqFt)}</td>
                        <td className="price-cell">
                          <strong>{formatINCompact(item.estPurchasePrice)}</strong>
                          <span className="table-sub">
                            {formatINR(item.estPurchasePrice)}
                          </span>
                        </td>
                        <td>{formatINR(item.maintenance)}</td>
                        <td>
                          <a
                            href={item.reraPortal}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="data-ext-link data-ext-link--gold"
                            aria-label={`Open RERA portal for ${item.city}`}
                          >
                            RERA <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </td>
                        <td>
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="data-ext-link"
                            aria-label={`View purchase source for ${item.locality}, ${item.city}`}
                          >
                            View <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* NRI HOUSING & MANAGEMENT SERVICES */}
        {isHousingView && housingTab === "management" && (
          <section aria-label="NRI housing and property management services">
            {renderSearchBar(
              "Search provider, city, or service...",
              <div className="segment-group" role="group" aria-label="Filter provider type">
                {[
                  { id: "all", label: "All" },
                  { id: "management", label: "Property Mgmt" },
                  { id: "portal", label: "Portals" },
                  { id: "advisory", label: "Advisory" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={mgmtGroup === tab.id}
                    className={`segment-btn ${mgmtGroup === tab.id ? "is-active" : ""}`}
                    onClick={() => setMgmtGroup(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>,
              filteredMgmt.length,
              nriHousingServices.length
            )}

            {filteredMgmt.length === 0 ? (
              renderEmptyState()
            ) : (
              <ul className="data-card-grid">
                {filteredMgmt.map((item) => (
                  <li key={item.id}>
                    <article className="data-card">
                      <div className="data-card-header">
                        <div>
                          <span className="data-id-badge">
                            {item.id} · {item.category}
                          </span>
                          <h2>{item.providerName}</h2>
                        </div>
                        <Building2
                          size={22}
                          strokeWidth={1.5}
                          className="data-header-icon"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="data-card-env">{item.keyServices}</p>

                      <dl className="data-details-grid">
                        <div>
                          <dt>Cities Covered</dt>
                          <dd>{item.citiesCovered}</dd>
                        </div>
                        <div>
                          <dt>Pricing Notes</dt>
                          <dd>{item.pricingNotes}</dd>
                        </div>
                        <div>
                          <dt>NRI Property Mgmt</dt>
                          <dd>{item.nriPropertyManagement}</dd>
                        </div>
                        <div>
                          <dt>Documentation Help</dt>
                          <dd>{item.documentationAssistance}</dd>
                        </div>
                      </dl>

                      <div className="data-card-footer">
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="data-ext-link data-ext-link--primary"
                        >
                          Visit {item.providerName}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* HOME SETUP & RELATED SERVICES */}
        {isHousingView && housingTab === "setup" && (
          <section aria-label="Home setup and related services">
            {renderSearchBar(
              "Search setup provider, city, or service...",
              <select
                aria-label="Filter by service category"
                value={setupCategory}
                onChange={(e) => setSetupCategory(e.target.value)}
                className="dashboard-select"
              >
                {setupCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "All" ? "All Categories" : cat}
                  </option>
                ))}
              </select>,
              filteredSetup.length,
              homeSetupServices.length
            )}

            {filteredSetup.length === 0 ? (
              renderEmptyState()
            ) : (
              <ul className="data-card-grid">
                {filteredSetup.map((item) => (
                  <li key={item.id}>
                    <article className="data-card">
                      <div className="data-card-header">
                        <div>
                          <span className="data-id-badge">
                            {item.id} · {item.category}
                          </span>
                          <h2>{item.providerName}</h2>
                        </div>
                      </div>

                      <p className="data-card-env">{item.servicesOffered}</p>

                      <dl className="data-details-grid">
                        <div>
                          <dt>Cities Covered</dt>
                          <dd>{item.citiesCovered}</dd>
                        </div>
                        <div>
                          <dt>Pricing Notes</dt>
                          <dd>{item.pricingNotes}</dd>
                        </div>
                      </dl>

                      <div className="data-card-footer">
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="data-ext-link data-ext-link--primary"
                        >
                          Visit {item.providerName}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* RESEARCH SOURCES & REFERENCES */}
        {isHousingView && housingTab === "sources" && (
          <section aria-label="Research sources and official RERA portals">
            {renderSearchBar(
              "Search source name, category, or state...",
              <select
                aria-label="Filter by source category"
                value={sourceCategory}
                onChange={(e) => setSourceCategory(e.target.value)}
                className="dashboard-select"
              >
                {sourceCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "All" ? "All Categories" : cat}
                  </option>
                ))}
              </select>,
              filteredSources.length,
              researchSources.length
            )}

            {filteredSources.length === 0 ? (
              renderEmptyState()
            ) : (
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="sources-table-caption"
                className="data-table-wrapper"
              >
                <table className="data-table data-table--sources">
                  <caption id="sources-table-caption" className="visually-hidden">
                    Verified real estate portals, NRI service providers and state RERA references
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Source</th>
                      <th scope="col">Category</th>
                      <th scope="col">Coverage</th>
                      <th scope="col">Official Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSources.map((item) => (
                      <tr key={item.id}>
                        <th scope="row">
                          <span className="table-id">{item.id}</span>
                          <strong>{item.name}</strong>
                        </th>
                        <td>
                          <span
                            className={`status-pill ${
                              item.category === "State RERA Portal"
                                ? "status-pill--gold"
                                : ""
                            }`}
                          >
                            {item.category}
                          </span>
                        </td>
                        <td>{item.coverage}</td>
                        <td>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="data-ext-link"
                            aria-label={`Open official website for ${item.name}`}
                          >
                            Open Portal <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
