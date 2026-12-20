import { useState } from "react";
import { SERVICES } from "../../data/services";
import { useMeeting } from "../../context/MeetingContext";
import { SmartLink } from "../shell/SmartLink";

type PillarKey = "vision" | "agents" | "software" | "automation";

interface PillarSpec {
  id: PillarKey;
  label: string;
  title: string;
  description: string;
  servicePath: string;
  specs: string[];
}

const PILLARS: PillarSpec[] = [
  {
    id: "vision",
    label: "Computer Vision",
    title: "Spatial awareness from existing camera feeds.",
    description:
      "Monitor table states, queue dwell times, and clearing readiness in real time without facial recognition.",
    servicePath: "/services/computer-vision",
    specs: ["Anonymous zone tracking", "Deterministic alert thresholds", "Edge or cloud inference"],
  },
  {
    id: "agents",
    label: "AI Agents",
    title: "Autonomous workflows backed by strict guardrails.",
    description:
      "Multi-step agents that classify inputs, invoke real APIs, validate schemas, and escalate edge cases to humans.",
    servicePath: "/services/agentic-workflows",
    specs: ["Schema-validated tool calls", "Human-in-the-loop fallback", "Full audit trace"],
  },
  {
    id: "software",
    label: "Custom Software",
    title: "Fast, durable interfaces built for daily operators.",
    description:
      "Bespoke web applications, internal consoles, and multi-tenant SaaS engineered for clarity under load.",
    servicePath: "/services/custom-software",
    specs: ["React & TypeScript frontends", "Role-based access control", "Real-time live state"],
  },
  {
    id: "automation",
    label: "Automation",
    title: "Event pipelines that remove manual handoffs.",
    description:
      "Connect POS, CRM, billing, and messaging tools so records sync and alerts fire automatically.",
    servicePath: "/services/ai-automation",
    specs: ["Webhook & API orchestration", "Retry & dead-letter safety", "Zero spreadsheet copying"],
  },
];

function PillarVisual({ pillar }: { pillar: PillarKey }) {
  if (pillar === "vision") {
    return (
      <div className="cap-vis cap-vis--vision" aria-hidden="true">
        <div className="cap-vis__grid">
          <div className="cap-zone-box">
            <span>Z-01</span>
            <small>Attended</small>
          </div>
          <div className="cap-zone-box is-alert">
            <span>Z-04</span>
            <small>15:00 Alert</small>
          </div>
          <div className="cap-zone-box">
            <span>Z-02</span>
            <small>Open</small>
          </div>
          <div className="cap-zone-box is-dashed">
            <span>Z-06</span>
            <small>Clearing</small>
          </div>
        </div>
        <div className="cap-vis__caption">Bounding geometry stream &middot; Zero identity tracking</div>
      </div>
    );
  }
  if (pillar === "agents") {
    return (
      <div className="cap-vis cap-vis--agents" aria-hidden="true">
        <div className="cap-agent-step">
          <span className="cap-agent-idx">01</span>
          <strong>Plan</strong>
          <small>Decompose task into typed steps</small>
        </div>
        <div className="cap-agent-step is-active">
          <span className="cap-agent-idx">02</span>
          <strong>Guardrail</strong>
          <small>Verify JSON schema &amp; policy</small>
        </div>
        <div className="cap-agent-step">
          <span className="cap-agent-idx">03</span>
          <strong>Execute</strong>
          <small>Call API &amp; log outcome</small>
        </div>
      </div>
    );
  }
  if (pillar === "software") {
    return (
      <div className="cap-vis cap-vis--software" aria-hidden="true">
        <div className="cap-app-window">
          <div className="cap-app-top">
            <span />
            <span />
            <span />
            <small>ops-console.internal</small>
          </div>
          <div className="cap-app-rows">
            <div className="cap-app-bar" style={{ width: "62%" }} />
            <div className="cap-app-cols">
              <div />
              <div className="is-accent" />
              <div />
            </div>
            <div className="cap-app-bar" style={{ width: "84%" }} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="cap-vis cap-vis--auto" aria-hidden="true">
      <div className="cap-pipe-row">
        <span>POS</span>
        <i />
        <span>Webhook</span>
        <i />
        <span>Queue</span>
        <i />
        <strong>Dashboard</strong>
      </div>
      <div className="cap-pipe-row">
        <span>Form</span>
        <i />
        <span>Validate</span>
        <i />
        <span>Notify</span>
        <i />
        <strong>CRM Sync</strong>
      </div>
    </div>
  );
}

export function CapabilitiesScene() {
  const { openMeetingModal } = useMeeting();
  const [activeKey, setActiveKey] = useState<PillarKey>("vision");
  const activePillar = PILLARS.find((p) => p.id === activeKey) || PILLARS[0];

  return (
    <section
      className="cap-section"
      id="scene-capabilities"
      aria-labelledby="cap-heading"
    >
      <div className="container">
        <div className="section-head-row">
          <div>
            <span className="eyebrow-editorial">Capabilities</span>
            <h2 className="section-heading" id="cap-heading">
              Systems engineered for{" "}
              <em className="editorial-em">production.</em>
            </h2>
          </div>
          <SmartLink to="/services" className="btn btn--outline btn--sm">
            All services &rarr;
          </SmartLink>
        </div>

        <div className="cap-switcher" role="tablist" aria-label="Core engineering capabilities">
          {PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={activeKey === p.id}
              className={`cap-switcher__tab${activeKey === p.id ? " is-active" : ""}`}
              onClick={() => setActiveKey(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="cap-showcase">
          <PillarVisual pillar={activePillar.id} />

          <div className="cap-showcase__copy">
            <h3 className="cap-showcase__title">{activePillar.title}</h3>
            <p className="cap-showcase__desc">{activePillar.description}</p>
            <ul className="cap-showcase__specs">
              {activePillar.specs.map((spec) => (
                <li key={spec}>
                  <i aria-hidden="true" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
            <div className="cap-showcase__actions">
              <button
                type="button"
                className="btn btn--crimson btn--sm"
                onClick={() => openMeetingModal()}
              >
                Book a Meeting
              </button>
              <SmartLink to={activePillar.servicePath} className="btn btn--outline btn--sm">
                Service details &rarr;
              </SmartLink>
            </div>
          </div>
        </div>

        <div className="cap-bento" aria-label="All six engineering services">
          {SERVICES.map((svc) => (
            <SmartLink key={svc.slug} to={svc.path} className="cap-bento__cell">
              <div className="cap-bento__top">
                <span className="cap-bento__idx">{svc.index}</span>
                <span className="cap-bento__arrow" aria-hidden="true">&rarr;</span>
              </div>
              <h3 className="cap-bento__title">{svc.shortTitle}</h3>
              <p className="cap-bento__desc">{svc.subheadline}</p>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  );
}
