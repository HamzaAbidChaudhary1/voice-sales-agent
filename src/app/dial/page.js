"use client";

import { useState, useEffect, useCallback } from "react";

export default function DialerPage() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [callState, setCallState] = useState("idle"); // idle, ringing, connected, ended
  const [callTimer, setCallTimer] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState([]);

  // Timer for active call
  useEffect(() => {
    let interval;
    if (callState === "connected") {
      interval = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callState]);

  // Simulated live transcript
  useEffect(() => {
    if (callState !== "connected") return;

    const simulatedLines = [
      { speaker: "ai", text: "Hi there! My name is Sarah and I'm calling from NestedFusion AI Solutions...", delay: 2000 },
      { speaker: "ai", text: "This call may be recorded for quality purposes. How are you doing today?", delay: 5000 },
      { speaker: "human", text: "I'm doing well, thank you. What's this about?", delay: 9000 },
      { speaker: "ai", text: "I'm reaching out to local dental practices like yours because we've developed an AI-powered system...", delay: 12000 },
      { speaker: "ai", text: "...that can automate your appointment scheduling, follow-ups, and even handle after-hours calls.", delay: 16000 },
      { speaker: "human", text: "That sounds interesting. We do have issues with missed calls.", delay: 21000 },
      { speaker: "ai", text: "That's exactly what we hear from most practices! Our system answers every call 24/7...", delay: 24000 },
    ];

    const timeouts = simulatedLines.map((line) =>
      setTimeout(() => {
        setLiveTranscript((prev) => [...prev, line]);
      }, line.delay)
    );

    return () => timeouts.forEach(clearTimeout);
  }, [callState]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleDial = useCallback(() => {
    if (!phoneNumber.trim() || phoneNumber.length < 10) {
      return;
    }

    if (callState === "idle" || callState === "ended") {
      setCallState("ringing");
      setCallTimer(0);
      setLiveTranscript([]);

      // Simulate ring → connect
      setTimeout(() => {
        setCallState("connected");
      }, 3000);
    }
  }, [phoneNumber, callState]);

  const handleHangup = useCallback(() => {
    setCallState("ended");
  }, []);

  const handleNumpadPress = useCallback((digit) => {
    setPhoneNumber((prev) => {
      if (prev.length >= 15) return prev;
      return prev + digit;
    });
  }, []);

  const handleBackspace = useCallback(() => {
    setPhoneNumber((prev) => prev.slice(0, -1));
  }, []);

  const numpadKeys = [
    { digit: "1", sub: "" },
    { digit: "2", sub: "ABC" },
    { digit: "3", sub: "DEF" },
    { digit: "4", sub: "GHI" },
    { digit: "5", sub: "JKL" },
    { digit: "6", sub: "MNO" },
    { digit: "7", sub: "PQRS" },
    { digit: "8", sub: "TUV" },
    { digit: "9", sub: "WXYZ" },
    { digit: "*", sub: "" },
    { digit: "0", sub: "+" },
    { digit: "#", sub: "" },
  ];

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Dialer</h1>
        <p className="page-subtitle">
          Initiate outbound sales calls to prospects
        </p>
      </div>

      <div className="page-body">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: callState === "connected" ? "480px 1fr" : "1fr",
            gap: 24,
            maxWidth: callState === "connected" ? "100%" : "480px",
            margin: callState === "connected" ? 0 : "0 auto",
          }}
        >
          {/* Dialer Card */}
          <div className="dialer-card" id="dialer-card">
            {/* Phone Number Display */}
            {callState === "idle" || callState === "ended" ? (
              <>
                <div style={{ textAlign: "center", marginBottom: 8 }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "var(--text-muted)",
                      marginBottom: 12,
                    }}
                  >
                    Enter Phone Number
                  </div>
                  <div
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <input
                      type="tel"
                      className="input input-lg input-phone"
                      placeholder="(555) 123-4567"
                      value={phoneNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^\d+*#]/g, "");
                        if (val.length <= 15) setPhoneNumber(val);
                      }}
                      id="phone-input"
                      style={{ textAlign: "center", paddingLeft: 20 }}
                    />
                  </div>
                </div>

                {/* Numpad */}
                <div className="dial-numpad">
                  {numpadKeys.map((key) => (
                    <button
                      key={key.digit}
                      className="numpad-btn"
                      onClick={() => handleNumpadPress(key.digit)}
                      id={`numpad-${key.digit === "*" ? "star" : key.digit === "#" ? "hash" : key.digit}`}
                    >
                      {key.digit}
                      {key.sub && (
                        <span className="numpad-sub">{key.sub}</span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Action Buttons */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 16,
                  }}
                >
                  {phoneNumber.length > 0 && (
                    <button
                      className="btn btn-ghost btn-icon"
                      onClick={handleBackspace}
                      style={{ fontSize: 18 }}
                      id="backspace-btn"
                    >
                      ⌫
                    </button>
                  )}
                  <button
                    className={`call-btn ${phoneNumber.length < 10 ? "" : ""}`}
                    onClick={handleDial}
                    disabled={phoneNumber.length < 10}
                    style={{
                      opacity: phoneNumber.length < 10 ? 0.4 : 1,
                      cursor:
                        phoneNumber.length < 10
                          ? "not-allowed"
                          : "pointer",
                    }}
                    id="call-btn"
                  >
                    📞
                  </button>
                  {phoneNumber.length > 0 && (
                    <button
                      className="btn btn-ghost btn-icon"
                      onClick={() => setPhoneNumber("")}
                      style={{ fontSize: 14 }}
                      id="clear-btn"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {callState === "ended" && (
                  <div
                    style={{
                      textAlign: "center",
                      marginTop: 20,
                      padding: "12px 16px",
                      background: "rgba(52, 211, 153, 0.08)",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid rgba(52, 211, 153, 0.15)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        color: "var(--accent-emerald)",
                        fontWeight: 600,
                      }}
                    >
                      ✓ Call Ended
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--text-muted)",
                        marginTop: 4,
                      }}
                    >
                      Duration: {formatTimer(callTimer)} · Transcript saved
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Active Call View */
              <div className="call-status">
                {callState === "ringing" ? (
                  <>
                    <div
                      className="call-status-icon"
                      style={{
                        background: "rgba(251, 191, 36, 0.12)",
                        border: "1px solid rgba(251, 191, 36, 0.2)",
                      }}
                    >
                      <span
                        style={{
                          animation: "spin 2s linear infinite",
                          display: "inline-block",
                        }}
                      >
                        📡
                      </span>
                    </div>
                    <div className="call-status-text">Ringing...</div>
                    <div className="call-status-sub">
                      Connecting to {phoneNumber}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: 6,
                        marginTop: 16,
                      }}
                    >
                      <span
                        className="pulse-dot"
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: "var(--accent-amber)",
                        }}
                      />
                      <span
                        className="pulse-dot"
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: "var(--accent-amber)",
                        }}
                      />
                      <span
                        className="pulse-dot"
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: "var(--accent-amber)",
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      className="call-status-icon"
                      style={{
                        background: "rgba(52, 211, 153, 0.12)",
                        border: "1px solid rgba(52, 211, 153, 0.2)",
                      }}
                    >
                      🔊
                    </div>
                    <div className="call-status-text">Call Active</div>
                    <div className="call-status-sub">{phoneNumber}</div>
                    <div className="call-timer">
                      {formatTimer(callTimer)}
                    </div>

                    {/* Sound Wave Animation */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 3,
                        height: 32,
                        marginBottom: 16,
                      }}
                    >
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div
                          key={i}
                          style={{
                            width: 3,
                            borderRadius: 2,
                            background: "var(--accent-indigo)",
                            animation: `soundWave 1.2s ease-in-out ${i * 0.1}s infinite`,
                            height: `${8 + Math.random() * 20}px`,
                          }}
                        />
                      ))}
                      <style jsx>{`
                        @keyframes soundWave {
                          0%,
                          100% {
                            height: 6px;
                            opacity: 0.4;
                          }
                          50% {
                            height: ${20 + Math.random() * 12}px;
                            opacity: 1;
                          }
                        }
                      `}</style>
                    </div>
                  </>
                )}

                <button
                  className="call-btn calling"
                  onClick={handleHangup}
                  id="hangup-btn"
                >
                  📵
                </button>
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    marginTop: 12,
                  }}
                >
                  Click to end call
                </div>
              </div>
            )}
          </div>

          {/* Live Transcript (only during connected call) */}
          {callState === "connected" && (
            <div
              className="detail-card"
              style={{ height: "fit-content" }}
              id="live-transcript-card"
            >
              <div className="detail-card-header">
                <div className="detail-card-title">
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "var(--accent-rose)",
                      display: "inline-block",
                      animation: "dotPulse 1.5s infinite",
                      marginRight: 4,
                    }}
                  />
                  Live Transcript
                </div>
                <span
                  style={{ fontSize: 12, color: "var(--text-muted)" }}
                >
                  {liveTranscript.length} messages
                </span>
              </div>
              <div className="live-transcript" id="live-transcript">
                {liveTranscript.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      color: "var(--text-muted)",
                      fontSize: 13,
                      padding: 20,
                    }}
                  >
                    Waiting for conversation to begin...
                  </div>
                ) : (
                  liveTranscript.map((line, i) => (
                    <div key={i} className="live-line">
                      <span className={`speaker ${line.speaker}`}>
                        {line.speaker === "ai" ? "🤖 AI:" : "👤 User:"}
                      </span>
                      <span style={{ color: "var(--text-secondary)" }}>
                        {line.text}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Recent Quick Dial */}
        {(callState === "idle" || callState === "ended") && (
          <div
            style={{
              maxWidth: 480,
              margin: "24px auto 0",
            }}
          >
            <div className="detail-card" id="recent-numbers-card">
              <div className="detail-card-header">
                <div className="detail-card-title">⚡ Quick Dial</div>
              </div>
              <div style={{ padding: 12 }}>
                {[
                  {
                    number: "+14155559876",
                    label: "Bright Smile Dental",
                    outcome: "demo-booked",
                  },
                  {
                    number: "+16175553210",
                    label: "Patel Dental Group",
                    outcome: "demo-booked",
                  },
                  {
                    number: "+12125558432",
                    label: "Premier Dental NYC",
                    outcome: "interested",
                  },
                ].map((item, i) => (
                  <button
                    key={i}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background: "transparent",
                      border: "none",
                      borderBottom:
                        i < 2
                          ? "1px solid var(--border-secondary)"
                          : "none",
                      color: "var(--text-primary)",
                      cursor: "pointer",
                      borderRadius: 0,
                      transition: "background var(--transition-fast)",
                    }}
                    onClick={() => setPhoneNumber(item.number.replace("+1", ""))}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(99, 102, 241, 0.04)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                    id={`quick-dial-${i}`}
                  >
                    <div style={{ textAlign: "left" }}>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 500,
                        }}
                      >
                        {item.label}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "var(--text-muted)",
                          fontFamily: "var(--font-mono)",
                          marginTop: 2,
                        }}
                      >
                        {item.number}
                      </div>
                    </div>
                    <span
                      className={`badge ${item.outcome === "demo-booked" ? "outcome-demo-booked" : "outcome-interested"}`}
                    >
                      {item.outcome.replace("-", " ")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
