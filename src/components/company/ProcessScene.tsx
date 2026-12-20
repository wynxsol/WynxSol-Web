import { useState } from "react";

const STEPS = [
  {
    num: "01",
    title: "Discover",
    summary: "Map real bottlenecks, data sources, and latency constraints.",
    output: "System scope & feasibility brief",
  },
  {
    num: "02",
    title: "Architect",
    summary: "Design clean APIs, schemas, guardrails, and interface flows.",
    output: "Architecture spec & milestone plan",
  },
  {
    num: "03",
    title: "Engineer",
    summary: "Build modular AI pipelines and operator-ready software.",
    output: "Tested staging build with live telemetry",
  },
  {
    num: "04",
    title: "Deploy",
    summary: "Ship to production with monitoring, fallbacks, and handoff.",
    output: "Live deployment & operator playbook",
  },
];

export function ProcessScene() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx] || STEPS[0];
  const progressPct = ((activeIdx + 1) / STEPS.length) * 100;

  return (
    <section
      className="process-section"
      id="scene-process"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="section-head-row">
          <div>
            <span className="eyebrow-editorial">Process</span>
            <h2 className="section-heading" id="process-heading">
              From problem to{" "}
              <em className="editorial-em">deployed software.</em>
            </h2>
          </div>
          <span className="process-stage-counter">
            Step {current.num} of 0{STEPS.length}
          </span>
        </div>

        <div className="process-conduit" aria-hidden="true">
          <div className="process-conduit__fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="process-steps" role="tablist" aria-label="Delivery process steps">
          {STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`process-step${isActive ? " is-active" : ""}`}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <span className="process-step__num">{step.num}</span>
                <strong className="process-step__title">{step.title}</strong>
                <p className="process-step__summary">{step.summary}</p>
              </button>
            );
          })}
        </div>

        <div className="process-output-bar" role="status" aria-live="polite">
          <span className="process-output-bar__label">Deliverable</span>
          <strong className="process-output-bar__value">{current.output}</strong>
        </div>
      </div>
    </section>
  );
}
