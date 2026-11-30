"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const DISCIPLINES = [
  "Photography",
  "Videography",
  "Hair & Makeup",
  "Styling",
  "Design",
  "Copywriting",
  "Modeling",
  "Performance",
  "Music",
  "Other",
];

const STATUSES = [
  "waitlist",
  "founding_applicant",
  "founding_paid",
  "founding_approved",
  "founding_declined",
  "missed_founding",
];

const STATUS_LABELS = {
  waitlist: "Waitlist",
  founding_applicant: "Founding Applicant",
  founding_paid: "Founding Paid",
  founding_approved: "Founding Approved",
  founding_declined: "Founding Declined",
  missed_founding: "Missed Founding",
};

export default function AdminPage() {
  const router = useRouter();
  const [rows, setRows] = useState([]);
  const [seats, setSeats] = useState({ seatsLeft: null, totalSeats: 12, adjustment: 0 });
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [disciplineFilter, setDisciplineFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [actionPending, setActionPending] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/list", { cache: "no-store" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not load the leads.");
      }
      const sorted = [...(data.rows || [])].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setRows(sorted);
      setSeats({
        seatsLeft: data.seatsLeft,
        totalSeats: data.totalSeats,
        adjustment: data.adjustment,
      });
      setCounts(data.counts || {});
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (statusFilter && row.status !== statusFilter) return false;
      if (disciplineFilter && row.discipline !== disciplineFilter) return false;
      if (
        cityFilter &&
        !(row.cityState || "").toLowerCase().includes(cityFilter.toLowerCase())
      )
        return false;
      return true;
    });
  }, [rows, statusFilter, disciplineFilter, cityFilter]);

  const exportHref = useMemo(() => {
    const params = new URLSearchParams();
    if (statusFilter) params.set("status", statusFilter);
    if (disciplineFilter) params.set("discipline", disciplineFilter);
    if (cityFilter) params.set("city", cityFilter);
    const qs = params.toString();
    return `/api/admin/export${qs ? `?${qs}` : ""}`;
  }, [statusFilter, disciplineFilter, cityFilter]);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  async function handleSeatAdjust(delta) {
    setActionPending("seats");
    try {
      await fetch("/api/admin/seats-adjust", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta }),
      });
      await load();
    } finally {
      setActionPending("");
    }
  }

  async function handleSetStatus(leadId, status) {
    setActionPending(leadId);
    try {
      await fetch("/api/admin/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId, status }),
      });
      await load();
    } finally {
      setActionPending("");
    }
  }

  return (
    <div className="admin-wrap">
      <div className="admin-header">
        <h1 style={{ fontSize: "1.5rem", textTransform: "uppercase" }}>Leads</h1>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span className="admin-count">
            {loading ? "Loading…" : `${rows.length} total sign-ups`}
          </span>
          <button type="button" className="btn btn--outline" onClick={handleLogout}>
            Log Out
          </button>
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="admin-seats">
        <div>
          <p className="admin-seats__count">
            {seats.seatsLeft === null ? "—" : seats.seatsLeft} of {seats.totalSeats} founding
            seats left
          </p>
          <p className="admin-seats__adjustment">
            Manual adjustment: {seats.adjustment > 0 ? `+${seats.adjustment}` : seats.adjustment}
          </p>
        </div>
        <div className="admin-seats__buttons">
          <button
            type="button"
            className="btn btn--outline"
            disabled={actionPending === "seats"}
            onClick={() => handleSeatAdjust(1)}
            title="Use after you've actually refunded a declined applicant in Stripe"
          >
            +1 Seat
          </button>
          <button
            type="button"
            className="btn btn--outline"
            disabled={actionPending === "seats"}
            onClick={() => handleSeatAdjust(-1)}
          >
            −1 Seat
          </button>
        </div>
      </div>

      <div className="admin-status-counts">
        {STATUSES.map((s) => (
          <span key={s} className="admin-status-pill">
            {STATUS_LABELS[s]}: {counts[s] || 0}
          </span>
        ))}
      </div>

      <div className="admin-filters">
        <div className="field">
          <label htmlFor="statusFilter">Filter by status</label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="disciplineFilter">Filter by discipline</label>
          <select
            id="disciplineFilter"
            value={disciplineFilter}
            onChange={(e) => setDisciplineFilter(e.target.value)}
          >
            <option value="">All disciplines</option>
            {DISCIPLINES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="cityFilter">Filter by city</label>
          <input
            id="cityFilter"
            type="text"
            placeholder="Fort Wayne"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          />
        </div>

        <a href={exportHref} className="btn btn--gold">
          Export CSV
        </a>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Created</th>
              <th>Status</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City/State</th>
              <th>Discipline</th>
              <th>Portfolio</th>
              <th>Referral</th>
              <th>Heard From</th>
              <th>Work Statement</th>
              <th>Interested In</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {!loading && filteredRows.length === 0 && (
              <tr>
                <td colSpan={13}>No sign-ups match these filters yet.</td>
              </tr>
            )}
            {filteredRows.map((row, i) => (
              <tr key={row.leadId || i}>
                <td>{row.createdAt ? new Date(row.createdAt).toLocaleString() : ""}</td>
                <td>
                  {STATUS_LABELS[row.status] || row.status}
                  {row.status === "founding_declined" && row.refundFlag && (
                    <span className="admin-refund-flag"> · Refund pending</span>
                  )}
                </td>
                <td>
                  {row.firstName} {row.lastName}
                </td>
                <td>{row.email}</td>
                <td>{row.phone}</td>
                <td>{row.cityState}</td>
                <td>
                  {row.discipline === "Other" && row.disciplineOther
                    ? `Other — ${row.disciplineOther}`
                    : row.discipline}
                </td>
                <td>{row.portfolioLink}</td>
                <td>{row.referralCode}</td>
                <td>{row.howHeard}</td>
                <td className="admin-table__truncate" title={row.workStatement || ""}>
                  {row.workStatement}
                </td>
                <td>{row.interestArea}</td>
                <td>
                  {row.status === "founding_paid" && (
                    <div className="admin-row-actions">
                      <button
                        type="button"
                        className="btn btn--outline"
                        disabled={actionPending === row.leadId}
                        onClick={() => handleSetStatus(row.leadId, "founding_approved")}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="btn btn--outline"
                        disabled={actionPending === row.leadId}
                        onClick={() => handleSetStatus(row.leadId, "founding_declined")}
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
