import { useState } from "react";
import { useMeeting } from "../../context/MeetingContext";
import { SmartLink } from "../shell/SmartLink";

type PreviewTab = "vision" | "agents" | "telemetry";

const PREVIEW_TABLES = [
  { id: "T-01", x: 18, y: 34, status: "attended", label: "Attended" },
  { id: "T-02", x: 50, y: 26, status: "available", label: "Open" },
  { id: "T-03", x: 82, y: 32, status: "ready", label: "Ready" },
  { id: "T-04", x: 50, y: 66, status: "alert", label: "15:00 Alert" },
  { id: "T-05", x: 18, y: 74, status: "occupied", label: "06:20" },
  { id: "T-06", x: 82, y: 74, status: "cleaning", label: "Clear" },
] as const;

export function OpeningScene() {
  const { openMeetingModal } = useMeeting();
  const [activeTab, setActiveTab] = useState<PreviewTab>("vision");

  return (
    <section
      className="hero-section"
      id="company"
      aria-labelledby="opening-heading"
    >
      <span id="scene-opening" className="sr-only" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="hero-status-pill">
            <i className="hero-pulse-dot" aria-hidden="true" />
            <span>Islamabad &middot; Serving Pakistan, US, UK &amp; UAE</span>
          </div>

          <h1 className="hero-headline" id="opening-heading">
            We engineer AI systems that{" "}
            <em className="editorial-em">run real operations.</em>
          </h1>

          <p className="hero-subhead">
            Custom computer vision, autonomous agents, and production software built to replace
            manual bottlenecks.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn--crimson"
              id="hero-book-meeting-btn"
              onClick={() => openMeetingModal()}
            >
              Book a Meeting
            </button>
            <SmartLink to="/restaurant-ai" className="btn btn--outline">
              Explore Restaurant AI &rarr;
            </SmartLink>
          </div>
        </div>

        <div className="hero-workbench" aria-label="Interactive WynxSol system preview">
          <div className="hero-wb__chrome">
            <div className="hero-wb__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="hero-wb__tabs" role="tablist" aria-label="System preview modules">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "vision"}
                className={`hero-wb__tab${activeTab === "vision" ? " is-active" : ""}`}
                onClick={() => setActiveTab("vision")}
              >
                Floor Vision
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "agents"}
                className={`hero-wb__tab${activeTab === "agents" ? " is-active" : ""}`}
                onClick={() => setActiveTab("agents")}
              >
                Agent Guardrails
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "telemetry"}
                className={`hero-wb__tab${activeTab === "telemetry" ? " is-active" : ""}`}
                onClick={() => setActiveTab("telemetry")}
              >
                Telemetry Mesh
              </button>
            </div>
            <SmartLink to="/restaurant-ai" className="hero-wb__launch">
              Full demo &rarr;
            </SmartLink>
          </div>

          <div className="hero-wb__body">
            {activeTab === "vision" && (
              <div className="hero-wb__vision">
                <div className="hero-floor-canvas" aria-hidden="true">
                  <svg className="hero-floor-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="20" y1="16" x2="45" y2="61" className="hero-dispatch-path" />
                    <circle cx="20" cy="16" r="1.8" fill="rgba(255,255,255,0.6)" />
                    <circle cx="45" cy="61" r="1.8" fill="#B81D36" />
                  </svg>
                  <span className="hero-zone-label hero-zone-label--tl">Service Station</span>
                  <span className="hero-zone-label hero-zone-label--tr">Kitchen Pass</span>
                  {PREVIEW_TABLES.map((t) => (
                    <div
                      key={t.id}
                      className={`hero-table hero-table--${t.status}`}
                      style={{ left: `${t.x}%`, top: `${t.y}%` }}
                    >
                      <strong>{t.id}</strong>
                      <span>{t.label}</span>
                    </div>
                  ))}
                </div>
                <div className="hero-wb__side">
                  <div className="hero-wb__meta-row">
                    <span>CAM-01</span>
                    <span className="hero-wb__badge-live">Simulated</span>
                  </div>
                  <div className="hero-wb__alert">
                    <span>Escalation trigger</span>
                    <strong>T-04 waiting 15:00</strong>
                    <p>Waiter dispatched from Station A.</p>
                  </div>
                  <ul className="hero-wb__feed">
                    <li className="is-active">
                      <i /> 15:00 &middot; T-04 threshold alert
                    </li>
                    <li>
                      <i /> 14:42 &middot; T-06 departure detected
                    </li>
                    <li>
                      <i /> 12:15 &middot; T-01 attended (42s)
                    </li>
                  </ul>
                  <div className="hero-wb__foot">Zero facial recognition &middot; Zone geometry only</div>
                </div>
              </div>
            )}

            {activeTab === "agents" && (
              <div className="hero-wb__pipeline">
                <div className="hero-node-flow">
                  <div className="hero-node">
                    <span>Input</span>
                    <strong>Inbound Ticket</strong>
                    <small>Webhook &middot; JSON</small>
                  </div>
                  <div className="hero-node-arrow" aria-hidden="true">&rarr;</div>
                  <div className="hero-node hero-node--accent">
                    <span>Classifier</span>
                    <strong>Intent &amp; Entities</strong>
                    <small>184 ms &middot; 98.4%</small>
                  </div>
                  <div className="hero-node-arrow" aria-hidden="true">&rarr;</div>
                  <div className="hero-node">
                    <span>Policy Gate</span>
                    <strong>Schema Guardrail</strong>
                    <small>Deterministic check</small>
                  </div>
                  <div className="hero-node-arrow" aria-hidden="true">&rarr;</div>
                  <div className="hero-node hero-node--ok">
                    <span>Output</span>
                    <strong>Verified Action</strong>
                    <small>Logged + auditable</small>
                  </div>
                </div>
                <div className="hero-wb__log">
                  <div><span>guardrail.schema</span><em>PASS</em></div>
                  <div><span>policy.pii_redaction</span><em>ACTIVE</em></div>
                  <div><span>fallback.human_review</span><em>ARMED</em></div>
                </div>
              </div>
            )}

            {activeTab === "telemetry" && (
              <div className="hero-wb__mesh">
                <div className="hero-mesh-row">
                  <span className="hero-mesh-src">POS Terminal</span>
                  <span className="hero-mesh-bar"><i style={{ width: "86%" }} /></span>
                  <span className="hero-mesh-val">order.closed &rarr; CRM</span>
                </div>
                <div className="hero-mesh-row">
                  <span className="hero-mesh-src">Booking API</span>
                  <span className="hero-mesh-bar"><i style={{ width: "68%" }} /></span>
                  <span className="hero-mesh-val">table.reserved &rarr; Floor</span>
                </div>
                <div className="hero-mesh-row is-alert">
                  <span className="hero-mesh-src">Vision Node</span>
                  <span className="hero-mesh-bar"><i style={{ width: "94%" }} /></span>
                  <span className="hero-mesh-val">dwell.15m &rarr; Alert Bus</span>
                </div>
                <div className="hero-mesh-row">
                  <span className="hero-mesh-src">Ops Console</span>
                  <span className="hero-mesh-bar"><i style={{ width: "74%" }} /></span>
                  <span className="hero-mesh-val">state.sync &rarr; Live UI</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
