import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CarFront,
  Check,
  ClipboardCheck,
  FileText,
  GraduationCap,
  House,
  Landmark,
  LayoutGrid,
  LogIn,
  LogOut,
  Plane
} from "lucide-react";
import "../styles/DashboardMvp.css";

const API = "/api/v1";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "plan", label: "My Plan", icon: Plane },
  { id: "checklist", label: "Checklist", icon: ClipboardCheck }
];

const INFO_ITEMS = [
  { id: "resource-housing", label: "Housing", icon: House },
  { id: "resource-education", label: "Education", icon: GraduationCap },
  { id: "resource-transportation", label: "Transportation", icon: CarFront },
  { id: "resource-banking", label: "Banking", icon: Landmark },
  { id: "resource-documentation", label: "Documentation", icon: FileText }
];

function token() {
  return localStorage.getItem("nri_token");
}

async function request(path, options = {}) {
  const headers = {};
  const auth = token();
  if (auth) {
    headers.Authorization = `Bearer ${auth}`;
  }
  if (options.body) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(`${API}${path}`, { ...options, headers });
  if (res.status === 204) {
    return null;
  }
  if (!res.ok) {
    let message = "Something went wrong. Please try again.";
    try {
      const data = await res.json();
      if (data.detail) {
        message = data.detail;
      }
    } catch (err) {}
    throw new Error(message);
  }
  return res.json();
}

function DashboardMvp({
  user,
  activeSection = "overview",
  onSelectSection,
  onNavigateHome,
  onLoginClick,
  onLogout
}) {
  const [plan, setPlan] = useState(null);
  const [items, setItems] = useState([]);
  const [progress, setProgress] = useState(null);
  const [resources, setResources] = useState([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    move_date: "",
    family_size: "1",
    origin_country: "",
    destination_city: "",
    destination_state: "",
    notes: ""
  });

  const loadPlan = async () => {
    try {
      const data = await request("/relocation/plans");
      setPlan(data);
    } catch (err) {
      setPlan(null);
    }
  };

  useEffect(() => {
    loadPlan();
  }, []);

  useEffect(() => {
    if (!plan) {
      setItems([]);
      setProgress(null);
      return;
    }
    let ignore = false;
    const load = async () => {
      try {
        const data = await request(`/checklist/plan/${plan.id}`);
        if (!ignore) {
          setItems(data);
        }
      } catch (err) {}
      try {
        const data = await request(`/checklist/plan/${plan.id}/progress`);
        if (!ignore) {
          setProgress(data);
        }
      } catch (err) {}
    };
    load();
    return () => {
      ignore = true;
    };
  }, [plan]);

  useEffect(() => {
    if (!INFO_ITEMS.some((item) => item.id === activeSection)) {
      setResources([]);
      return;
    }
    let ignore = false;
    const category = activeSection.replace("resource-", "");
    request(`/resources?category=${category}`)
      .then((data) => {
        if (!ignore) {
          setResources(data);
        }
      })
      .catch((err) => {});
    return () => {
      ignore = true;
    };
  }, [activeSection]);

  useEffect(() => {
    if (plan) {
      setForm({
        move_date: plan.move_date,
        family_size: String(plan.family_size),
        origin_country: plan.origin_country || "",
        destination_city: plan.destination_city || "",
        destination_state: plan.destination_state || "",
        notes: plan.notes || ""
      });
    }
  }, [plan]);

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const savePlan = async (e) => {
    e.preventDefault();
    setMessage("");
    const payload = {
      move_date: form.move_date,
      family_size: Number(form.family_size),
      origin_country: form.origin_country || null,
      destination_city: form.destination_city || null,
      destination_state: form.destination_state || null,
      notes: form.notes || null
    };
    try {
      if (plan) {
        await request("/relocation/plans", {
          method: "PUT",
          body: JSON.stringify(payload)
        });
      } else {
        await request("/relocation/plans", {
          method: "POST",
          body: JSON.stringify(payload)
        });
      }
      await loadPlan();
      setMessage("Plan saved.");
    } catch (err) {
      setMessage(err.message);
    }
  };

  const removePlan = async () => {
    try {
      await request("/relocation/plans", { method: "DELETE" });
      setPlan(null);
      setItems([]);
      setProgress(null);
    } catch (err) {
      setMessage(err.message);
    }
  };

  const toggleItem = async (item) => {
    try {
      await request(`/checklist/${item.id}`, {
        method: "PATCH",
        body: JSON.stringify({ is_completed: !item.is_completed })
      });
      if (plan) {
        const data = await request(`/checklist/plan/${plan.id}`);
        setItems(data);
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  const firstName = user?.fullName?.trim().split(/\s+/)[0];
  const activeInfo = INFO_ITEMS.find((item) => item.id === activeSection);

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
        <div className="dashboard-sidebar-header">
          <span className="dashboard-sidebar-label">USER PORTAL</span>
          <p className="dashboard-sidebar-title">Navigation</p>
        </div>

        <nav className="dashboard-nav" aria-label="Dashboard sections">
          <ul className="dashboard-nav-list">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`dashboard-nav-link ${activeSection === item.id ? "is-active" : ""}`}
                    aria-current={activeSection === item.id ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onSelectSection) {
                        onSelectSection(item.id);
                      }
                    }}
                  >
                    <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                    <span className="dashboard-nav-text">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <p className="dashboard-nav-group-label">Info Pages</p>
          <ul className="dashboard-nav-list">
            {INFO_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`dashboard-nav-link ${activeSection === item.id ? "is-active" : ""}`}
                    aria-current={activeSection === item.id ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onSelectSection) {
                        onSelectSection(item.id);
                      }
                    }}
                  >
                    <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                    <span className="dashboard-nav-text">{item.label}</span>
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
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateHome) {
                onNavigateHome();
              }
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          {user ? (
            <button type="button" className="dashboard-utility-btn" onClick={onLogout}>
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button type="button" className="dashboard-utility-btn" onClick={onLoginClick}>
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
                {activeInfo ? `INFO PAGE · ${activeInfo.label.toUpperCase()}` : "USER DASHBOARD"}
              </span>
              <h1>
                {activeInfo
                  ? activeInfo.label
                  : activeSection === "plan"
                    ? "My Plan"
                    : activeSection === "checklist"
                      ? "Moving Checklist"
                      : firstName
                        ? <>Welcome back, <em>{firstName}.</em></>
                        : <>Your Relocation <em>Dashboard.</em></>}
              </h1>
              <p className="dashboard-subtitle">
                {activeInfo
                  ? "Information pages from the team resources."
                  : activeSection === "plan"
                    ? "One plan for your account. Save it once, update it later."
                    : activeSection === "checklist"
                      ? "The eight fixed checklist items for your plan."
                      : "Your central hub for moving back to India."}
              </p>
            </div>
          </div>
        </header>

        {activeSection === "overview" && (
          <section>
            <div className="dashboard-section-heading">
              <span>SUMMARY</span>
              <h2>Your relocation</h2>
              <p>Open the plan, the checklist, or any of the five info pages.</p>
            </div>
            <ul className="dashboard-services-grid">
              <li>
                <button type="button" className="dashboard-service-card-link" onClick={() => onSelectSection && onSelectSection("plan")}>
                  <article className="dashboard-service-card">
                    <span className="dashboard-card-number">01 · PLAN</span>
                    <h3>My Plan</h3>
                    <p>Create or update your one relocation plan.</p>
                    <span className="dashboard-card-action">Open <ArrowUpRight size={15} aria-hidden="true" /></span>
                  </article>
                </button>
              </li>
              <li>
                <button type="button" className="dashboard-service-card-link" onClick={() => onSelectSection && onSelectSection("checklist")}>
                  <article className="dashboard-service-card">
                    <span className="dashboard-card-number">02 · CHECKLIST</span>
                    <h3>Moving Checklist</h3>
                    <p>The eight fixed checklist items and their progress.</p>
                    <span className="dashboard-card-action">Open <ArrowUpRight size={15} aria-hidden="true" /></span>
                  </article>
                </button>
              </li>
              {INFO_ITEMS.map((item) => (
                <li key={item.id}>
                  <button type="button" className="dashboard-service-card-link" onClick={() => onSelectSection && onSelectSection(item.id)}>
                    <article className="dashboard-service-card">
                      <span className="dashboard-card-number">INFO</span>
                      <h3>{item.label}</h3>
                      <p>Info page: {item.label.toLowerCase()} resources.</p>
                      <span className="dashboard-card-action">Open <ArrowUpRight size={15} aria-hidden="true" /></span>
                    </article>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {activeSection === "plan" && (
          <section>
            <div className="dashboard-section-heading">
              <span>PLAN</span>
              <h2>My Plan</h2>
              <p>Set the move details. Saving creates the plan; saving again updates it.</p>
            </div>
            <form className="dashboard-plan-form" onSubmit={savePlan}>
              <label className="dashboard-plan-field">
                <span>Move date</span>
                <input type="date" value={form.move_date} onChange={(e) => setField("move_date", e.target.value)} />
              </label>
              <label className="dashboard-plan-field">
                <span>Family size</span>
                <input type="number" min="1" max="20" value={form.family_size} onChange={(e) => setField("family_size", e.target.value)} />
              </label>
              <label className="dashboard-plan-field">
                <span>Origin country</span>
                <input type="text" value={form.origin_country} onChange={(e) => setField("origin_country", e.target.value)} />
              </label>
              <label className="dashboard-plan-field">
                <span>Destination city</span>
                <input type="text" value={form.destination_city} onChange={(e) => setField("destination_city", e.target.value)} />
              </label>
              <label className="dashboard-plan-field">
                <span>Destination state</span>
                <input type="text" value={form.destination_state} onChange={(e) => setField("destination_state", e.target.value)} />
              </label>
              <label className="dashboard-plan-field">
                <span>Notes</span>
                <textarea rows={3} value={form.notes} onChange={(e) => setField("notes", e.target.value)} />
              </label>
              <div className="dashboard-plan-actions">
                <button type="submit" className="segment-btn">Save plan</button>
                {plan && (
                  <button type="button" className="dashboard-reset-btn" onClick={removePlan}>Delete plan</button>
                )}
              </div>
            </form>

            {plan && (
              <div className="dashboard-plan-details">
                <h3>Saved plan</h3>
                <p>Move date: {plan.move_date}</p>
                <p>Family size: {plan.family_size}</p>
                <p>Origin: {plan.origin_country || "Not set"}</p>
                <p>City: {plan.destination_city || "Not set"}</p>
                <p>State: {plan.destination_state || "Not set"}</p>
                <p>Notes: {plan.notes || "Not set"}</p>
              </div>
            )}

            {message && <p className="dashboard-message">{message}</p>}
          </section>
        )}

        {activeSection === "checklist" && (
          <section>
            <div className="dashboard-section-heading">
              <span>CHECKLIST</span>
              <h2>Moving Checklist</h2>
              <p>The eight fixed checklist items for your plan.</p>
            </div>
            {plan ? (
              progress ? (
                <>
                  <p className="dashboard-progress-text">
                    {progress.completed} of {progress.total} items done ({progress.percentage}%)
                  </p>
                  <ul className="dashboard-checklist">
                    {items.map((item) => (
                      <li key={item.id} className="dashboard-checklist-row">
                        <button
                          type="button"
                          className={`checklist-toggle ${item.is_completed ? "is-checked" : ""}`}
                          onClick={() => toggleItem(item)}
                          aria-pressed={item.is_completed}
                        >
                          {item.is_completed ? <Check size={14} /> : null}
                        </button>
                        <div>
                          <p>{item.title}</p>
                          <span>{item.category}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="dashboard-empty">
                  <p>Loading checklist items.</p>
                </div>
              )
            ) : (
              <div className="dashboard-empty">
                <p>No plan yet. Create a plan to load its checklist items.</p>
              </div>
            )}
          </section>
        )}

        {activeInfo && (
          <section>
            <div className="dashboard-section-heading">
              <span>INFO PAGE</span>
              <h2>{activeInfo.label}</h2>
              <p>From the team resources.</p>
            </div>
            {resources.length ? (
              <ul className="dashboard-info-list">
                {resources.map((row) => (
                  <li key={row.id} className="dashboard-info-card">
                    <h3>{row.title}</h3>
                    <p>{row.description}</p>
                    <a href={row.source_url} target="_blank" rel="noreferrer">Open source</a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="dashboard-empty">
                <p>No resources for this category.</p>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default DashboardMvp;
