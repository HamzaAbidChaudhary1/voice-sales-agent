"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  getCallById,
  formatDuration,
  formatPhoneNumber,
  formatFullDate,
  getStatusClass,
  getOutcomeClass,
} from "@/lib/mockData";

export default function CallDetailPage({ params }) {
  const { id } = use(params);
  const call = getCallById(id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(32);
  const [outcome, setOutcome] = useState(call?.outcome || "");
  const [notes, setNotes] = useState(call?.notes || "");

  if (!call) {
    return (
      <>
        <div className="page-header">
          <Link href="/" className="back-link">
            ← Back to Call History
          </Link>
          <h1 className="page-title">Call Not Found</h1>
        </div>
        <div className="page-body">
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <div className="empty-state-text">
              The call you&apos;re looking for doesn&apos;t exist.
            </div>
            <Link href="/" className="btn btn-primary" style={{ marginTop: 16 }}>
              Go Back
            </Link>
          </div>
        </div>
      </>
    );
  }

  // Generate fake waveform data
  const waveformBars = Array.from({ length: 60 }, () =>
    Math.max(8, Math.random() * 44)
  );

  const outcomes = [
    { value: "interested", label: "Interested" },
    { value: "demo-booked", label: "Demo Booked" },
    { value: "not-interested", label: "Not Interested" },
    { value: "voicemail", label: "Voicemail" },
    { value: "opt-out", label: "Opt-out" },
  ];

  return (
    <>
      <div className="page-header">
        <Link href="/" className="back-link" id="back-to-history">
          ← Back to Call History
        </Link>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h1 className="page-title">
              {formatPhoneNumber(call.to_number)}
            </h1>
            <p className="page-subtitle">
              {formatFullDate(call.start_time)} · {formatDuration(call.duration_seconds)}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <span className={`badge ${getStatusClass(call.status)}`}>
              {call.status}
            </span>
            <span className={`badge ${getOutcomeClass(call.outcome)}`}>
              {call.outcome?.replace("-", " ")}
            </span>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="detail-grid">
          {/* Left Column: Transcript + Audio */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Audio Player */}
            <div className="audio-player" id="audio-player">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--text-primary)",
                  }}
                >
                  📼 Call Recording
                </span>
                <span
                  style={{ fontSize: 12, color: "var(--text-muted)" }}
                >
                  {formatDuration(call.duration_seconds)}
                </span>
              </div>

              {/* Waveform Visualization */}
              <div className="audio-waveform">
                {waveformBars.map((height, i) => (
                  <div
                    key={i}
                    className={`waveform-bar ${i < waveformBars.length * (progress / 100) ? "played" : ""}`}
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>

              <div className="audio-controls">
                <button
                  className="play-btn"
                  onClick={() => setIsPlaying(!isPlaying)}
                  id="play-pause-btn"
                >
                  {isPlaying ? "⏸" : "▶"}
                </button>
                <span className="audio-time">
                  {formatDuration(
                    Math.floor(call.duration_seconds * (progress / 100))
                  )}
                </span>
                <div
                  className="audio-progress"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = ((e.clientX - rect.left) / rect.width) * 100;
                    setProgress(Math.max(0, Math.min(100, pct)));
                  }}
                >
                  <div
                    className="audio-progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="audio-time">
                  {formatDuration(call.duration_seconds)}
                </span>
              </div>
            </div>

            {/* Transcript */}
            <div className="detail-card" id="transcript-card">
              <div className="detail-card-header">
                <div className="detail-card-title">
                  💬 Conversation Transcript
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                  }}
                >
                  {call.transcript.length} messages
                </span>
              </div>

              {call.transcript.length === 0 ? (
                <div className="empty-state" style={{ padding: 40 }}>
                  <div className="empty-state-icon">📝</div>
                  <div className="empty-state-text">
                    No transcript available
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                    This call was not answered or was too short to transcribe.
                  </div>
                </div>
              ) : (
                <div className="transcript-container">
                  {call.transcript.map((msg, i) => (
                    <div
                      key={i}
                      className={`message-row ${msg.speaker}`}
                    >
                      <div
                        className={`message-avatar ${msg.speaker === "agent" ? "agent-avatar" : "user-avatar"}`}
                      >
                        {msg.speaker === "agent" ? "🤖" : "👤"}
                      </div>
                      <div>
                        <div className="message-bubble">{msg.text}</div>
                        <div className="message-time">
                          {msg.speaker === "agent" ? "AI Agent" : "Recipient"}{" "}
                          · {formatDuration(msg.timestamp_offset)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Metadata + Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Call Details */}
            <div className="detail-card" id="call-details-card">
              <div className="detail-card-header">
                <div className="detail-card-title">📋 Call Details</div>
              </div>
              <div className="meta-grid">
                <div className="meta-item">
                  <div className="meta-label">From</div>
                  <div
                    className="meta-value"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 13,
                    }}
                  >
                    {formatPhoneNumber(call.from_number)}
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">To</div>
                  <div
                    className="meta-value"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 13,
                    }}
                  >
                    {formatPhoneNumber(call.to_number)}
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Duration</div>
                  <div className="meta-value">
                    {call.duration_seconds > 0
                      ? `${formatDuration(call.duration_seconds)} (${call.duration_seconds}s)`
                      : "—"}
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Date & Time</div>
                  <div className="meta-value" style={{ fontSize: 12 }}>
                    {formatFullDate(call.start_time)}
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Status</div>
                  <div className="meta-value">
                    <span
                      className={`badge ${getStatusClass(call.status)}`}
                    >
                      {call.status}
                    </span>
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Call ID</div>
                  <div
                    className="meta-value"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: "var(--text-muted)",
                    }}
                  >
                    {call.id.slice(0, 12)}...
                  </div>
                </div>
              </div>
            </div>

            {/* Update Outcome */}
            <div className="detail-card" id="update-outcome-card">
              <div className="detail-card-header">
                <div className="detail-card-title">🎯 Update Outcome</div>
              </div>
              <div style={{ padding: 16 }}>
                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--text-secondary)",
                      marginBottom: 6,
                    }}
                  >
                    Outcome
                  </label>
                  <select
                    className="select"
                    style={{ width: "100%" }}
                    value={outcome}
                    onChange={(e) => setOutcome(e.target.value)}
                    id="outcome-select"
                  >
                    {outcomes.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--text-secondary)",
                      marginBottom: 6,
                    }}
                  >
                    Notes
                  </label>
                  <textarea
                    className="textarea"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add notes about this call..."
                    id="notes-textarea"
                  />
                </div>

                <button
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                  onClick={() => {
                    alert("Outcome updated! (Mock — would save to Supabase)");
                  }}
                  id="save-outcome-btn"
                >
                  💾 Save Changes
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="detail-card" id="quick-actions-card">
              <div className="detail-card-header">
                <div className="detail-card-title">⚡ Quick Actions</div>
              </div>
              <div
                style={{
                  padding: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <Link
                  href="/dial"
                  className="btn btn-secondary"
                  style={{ width: "100%", justifyContent: "flex-start" }}
                >
                  📞 Call Again
                </Link>
                <button
                  className="btn btn-secondary"
                  style={{ width: "100%", justifyContent: "flex-start" }}
                  onClick={() =>
                    alert("Download started! (Mock functionality)")
                  }
                >
                  ⬇️ Download Recording
                </button>
                <button
                  className="btn btn-secondary"
                  style={{ width: "100%", justifyContent: "flex-start" }}
                  onClick={() => {
                    const text = call.transcript
                      .map((m) => `[${m.speaker.toUpperCase()}]: ${m.text}`)
                      .join("\n");
                    navigator.clipboard
                      .writeText(text)
                      .then(() => alert("Transcript copied!"))
                      .catch(() => alert("Copy failed"));
                  }}
                >
                  📋 Copy Transcript
                </button>
                <button
                  className="btn btn-danger"
                  style={{ width: "100%", justifyContent: "flex-start" }}
                  onClick={() =>
                    alert("Call deleted! (Mock functionality)")
                  }
                >
                  🗑️ Delete Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
