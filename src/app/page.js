"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  mockCalls,
  formatDuration,
  formatPhoneNumber,
  formatDate,
  getStats,
  getStatusClass,
  getOutcomeClass,
} from "@/lib/mockData";

export default function CallHistory() {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const stats = getStats();

  const filteredCalls = useMemo(() => {
    let calls = [...mockCalls];

    if (filter !== "all") {
      if (filter === "demo-booked" || filter === "interested" || filter === "not-interested" || filter === "opt-out") {
        calls = calls.filter((c) => c.outcome === filter);
      } else {
        calls = calls.filter((c) => c.status === filter);
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      calls = calls.filter(
        (c) =>
          c.to_number.includes(q) ||
          c.outcome?.toLowerCase().includes(q) ||
          c.notes?.toLowerCase().includes(q)
      );
    }

    return calls;
  }, [filter, searchQuery]);

  const statCards = [
    {
      icon: "📞",
      iconBg: "rgba(99, 102, 241, 0.12)",
      value: stats.totalCalls,
      label: "Total Calls",
      change: "+12%",
      positive: true,
    },
    {
      icon: "✅",
      iconBg: "rgba(52, 211, 153, 0.12)",
      value: stats.demosBooked,
      label: "Demos Booked",
      change: "+25%",
      positive: true,
    },
    {
      icon: "📊",
      iconBg: "rgba(34, 211, 238, 0.12)",
      value: `${stats.conversionRate}%`,
      label: "Conversion Rate",
      change: "+8%",
      positive: true,
    },
    {
      icon: "⏱️",
      iconBg: "rgba(251, 191, 36, 0.12)",
      value: formatDuration(stats.avgDuration),
      label: "Avg Duration",
      change: "-5%",
      positive: false,
    },
  ];

  const filters = [
    { label: "All Calls", value: "all" },
    { label: "Completed", value: "completed" },
    { label: "Demo Booked", value: "demo-booked" },
    { label: "Interested", value: "interested" },
    { label: "No Answer", value: "no-answer" },
    { label: "Opt-out", value: "opt-out" },
  ];

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Call History</h1>
        <p className="page-subtitle">
          Monitor and manage all outbound sales calls
        </p>
      </div>

      <div className="page-body">
        {/* Stats Grid */}
        <div className="stats-grid">
          {statCards.map((stat, i) => (
            <div className="stat-card" key={i}>
              <div
                className="stat-icon"
                style={{ background: stat.iconBg }}
              >
                {stat.icon}
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <span
                className={`stat-change ${stat.positive ? "positive" : "negative"}`}
              >
                {stat.positive ? "↑" : "↓"} {stat.change}
              </span>
            </div>
          ))}
        </div>

        {/* Call Table */}
        <div className="table-container">
          <div className="table-header">
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div className="table-title">Recent Calls</div>
              <input
                className="input search-input"
                placeholder="Search calls..."
                style={{ width: 240, padding: "8px 12px 8px 36px", fontSize: 13 }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="search-calls"
              />
            </div>
            <div className="table-filters">
              {filters.map((f) => (
                <button
                  key={f.value}
                  className={`filter-btn ${filter === f.value ? "active" : ""}`}
                  onClick={() => setFilter(f.value)}
                  id={`filter-${f.value}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Phone Number</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Outcome</th>
                  <th>Notes</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredCalls.length === 0 ? (
                  <tr>
                    <td colSpan={7}>
                      <div className="empty-state">
                        <div className="empty-state-icon">📭</div>
                        <div className="empty-state-text">No calls found</div>
                        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                          Try adjusting your filters or search query
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredCalls.map((call) => (
                    <tr key={call.id} id={`call-row-${call.id.slice(0, 8)}`}>
                      <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                        {formatDate(call.created_at)}
                      </td>
                      <td>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: 13,
                            color: "var(--text-primary)",
                          }}
                        >
                          {formatPhoneNumber(call.to_number)}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontFamily: "var(--font-mono)" }}>
                          {call.duration_seconds > 0
                            ? formatDuration(call.duration_seconds)
                            : "—"}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusClass(call.status)}`}>
                          {call.status}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getOutcomeClass(call.outcome)}`}>
                          {call.outcome?.replace("-", " ") || "—"}
                        </span>
                      </td>
                      <td>
                        <span
                          style={{
                            maxWidth: 200,
                            display: "inline-block",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {call.notes || "—"}
                        </span>
                      </td>
                      <td>
                        <Link
                          href={`/call/${call.id}`}
                          className="btn btn-ghost btn-sm"
                          id={`view-call-${call.id.slice(0, 8)}`}
                        >
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination">
            <div className="pagination-info">
              Showing {filteredCalls.length} of {mockCalls.length} calls
            </div>
            <div className="pagination-btns">
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <button className="page-btn">→</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
