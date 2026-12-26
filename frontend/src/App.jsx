import { useCallback, useEffect, useMemo, useState } from "react";
import React from "react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  source: "Website",
  status: "New",
};
const STAT_CARDS = [
  ["total", "All leads"],
  ["new", "New"],
  ["contacted", "Contacted"],
  ["qualified", "Qualified"],
  ["converted", "Converted"],
];

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload.message || "Request failed. Please try again.";
    throw new Error(message);
  }
  return payload;
}

function App() {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    contacted: 0,
    qualified: 0,
    converted: 0,
  });
  const [form, setForm] = useState(EMPTY_FORM);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (statusFilter !== "All") params.set("status", statusFilter);
      const [leadResponse, statsResponse] = await Promise.all([
        request(`/api/leads?${params.toString()}`),
        request("/api/stats"),
      ]);
      setLeads(leadResponse.data);
      setStats(statsResponse.data);
    } catch (err) {
      setError(
        `${err.message} Make sure the backend is running on ${API_BASE}.`,
      );
    } finally {
      setLoading(false);
    }
  }, [query, statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const visibleCount = useMemo(() => leads.length, [leads]);

  function updateForm(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await request("/api/leads", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm(EMPTY_FORM);
      setNotice("Lead added successfully.");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function changeStatus(id, status) {
    setError("");
    setNotice("");
    try {
      await request(`/api/leads/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setNotice("Lead status updated.");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteLead(id) {
    if (!window.confirm("Delete this lead?")) return;
    setError("");
    setNotice("");
    try {
      await request(`/api/leads/${id}`, { method: "DELETE" });
      setNotice("Lead deleted.");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="LeadDesk home">
          <span className="brand-mark">L</span> LeadDesk
        </a>
        <div className="topbar-right">
          <span className="live-dot" /> CRM workspace{" "}
          <span className="avatar">AS</span>
        </div>
      </header>

      <section className="intro" id="top">
        <div>
          <p className="eyebrow">CUSTOMER RELATIONSHIP MANAGEMENT</p>
          <h1>Lead management</h1>
          <p className="subheading">
            Keep every opportunity organised, from first contact to conversion.
          </p>
        </div>
        <a
          className="legacy-link"
          href="/legacy-import.html"
          target="_blank"
          rel="noreferrer"
        >
          Open jQuery legacy page ↗
        </a>
      </section>

      <section className="stats-grid" aria-label="Lead summary">
        {STAT_CARDS.map(([key, label]) => (
          <article className="stat-card" key={key}>
            <span>{label}</span>
            <strong>{stats[key] ?? 0}</strong>
          </article>
        ))}
      </section>

      <div className="content-grid">
        <section className="panel form-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">NEW RECORD</p>
              <h2>Add a lead</h2>
            </div>
            <span className="heading-icon">＋</span>
          </div>
          <form onSubmit={handleSubmit} className="lead-form">
            <label>
              Full name
              <input
                name="name"
                value={form.name}
                onChange={updateForm}
                placeholder="e.g. Priya Sharma"
                required
                maxLength="80"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={updateForm}
                placeholder="priya@company.com"
                required
              />
            </label>
            <label>
              Phone number
              <input
                name="phone"
                value={form.phone}
                onChange={updateForm}
                placeholder="9876543210"
                required
              />
            </label>
            <label>
              Company
              <input
                name="company"
                value={form.company}
                onChange={updateForm}
                placeholder="Company name"
                required
              />
            </label>
            <div className="two-columns">
              <label>
                Lead source
                <select name="source" value={form.source} onChange={updateForm}>
                  <option>Website</option>
                  <option>Referral</option>
                  <option>Social Media</option>
                  <option>Advertisement</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Status
                <select name="status" value={form.status} onChange={updateForm}>
                  <option>New</option>
                  <option>Contacted</option>
                  <option>Qualified</option>
                  <option>Converted</option>
                </select>
              </label>
            </div>
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? "Saving…" : "＋ Add lead"}
            </button>
          </form>
        </section>

        <section className="panel leads-panel">
          <div className="panel-heading leads-heading">
            <div>
              <p className="eyebrow">PIPELINE</p>
              <h2>
                Recent leads <span className="count-pill">{visibleCount}</span>
              </h2>
            </div>
          </div>
          <div className="filters">
            <label className="search-box">
              <span>⌕</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, email or company"
                aria-label="Search leads"
              />
            </label>
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by status"
            >
              <option>All</option>
              <option>New</option>
              <option>Contacted</option>
              <option>Qualified</option>
              <option>Converted</option>
            </select>
          </div>
          {notice && (
            <p className="notice" role="status">
              {notice}
            </p>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {loading ? (
            <div className="empty-state">Loading leads…</div>
          ) : leads.length === 0 ? (
            <div className="empty-state">
              No leads found. Add a new lead to get started.
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Lead</th>
                    <th>Company</th>
                    <th>Source</th>
                    <th>Status</th>
                    <th aria-label="Actions" />
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id}>
                      <td>
                        <div className="lead-person">
                          <span className="person-avatar">
                            {lead.name.slice(0, 1).toUpperCase()}
                          </span>
                          <span>
                            <strong>{lead.name}</strong>
                            <small>{lead.email}</small>
                          </span>
                        </div>
                      </td>
                      <td>{lead.company}</td>
                      <td>{lead.source}</td>
                      <td>
                        <select
                          className={`status-select status-${lead.status.toLowerCase()}`}
                          value={lead.status}
                          onChange={(event) =>
                            changeStatus(lead.id, event.target.value)
                          }
                          aria-label={`Status for ${lead.name}`}
                        >
                          <option>New</option>
                          <option>Contacted</option>
                          <option>Qualified</option>
                          <option>Converted</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="delete-button"
                          onClick={() => deleteLead(lead.id)}
                          aria-label={`Delete ${lead.name}`}
                          title="Delete lead"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="panel-footnote">
            Showing {visibleCount} matching lead{visibleCount === 1 ? "" : "s"}.
            Changes are saved by the API.
          </p>
        </section>
      </div>
      <footer className="footer">
        LeadDesk Mini CRM{" "}
        <span>Built with React + Node.js + Express + jQuery</span>
      </footer>
    </main>
  );
}

export default App;
