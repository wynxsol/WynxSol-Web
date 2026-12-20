import { SmartLink } from "../shell/SmartLink";

const INDEX_ITEMS = [
  {
    title: "Autonomous Pipeline Engine",
    meta: "Multi-agent orchestration & deterministic guardrails",
    tag: "Concept",
    to: "/services/agentic-workflows",
  },
  {
    title: "Unified Telemetry Mesh",
    meta: "Real-time POS, CRM & operational webhook bus",
    tag: "Architecture",
    to: "/services/system-integrations",
  },
  {
    title: "Agent Guardrails Repository",
    meta: "Open-source engineering notes & schema validation patterns",
    tag: "Engineering Log",
    to: "/blog",
  },
];

export function WorkScene() {
  return (
    <section
      className="work-section"
      id="scene-work"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="section-head-row">
          <div>
            <span className="eyebrow-editorial">Selected Work</span>
            <h2 className="section-heading" id="work-heading">
              Flagship systems &amp;{" "}
              <em className="editorial-em">concepts.</em>
            </h2>
          </div>
          <span className="work-disclosure">
            Clearly labelled engineering concepts &mdash; zero fabricated client metrics.
          </span>
        </div>

        <article className="work-spotlight">
          <div className="work-spotlight__copy">
            <span className="work-spotlight__tag">Flagship Concept</span>
            <h3 className="work-spotlight__title">Restaurant Intelligence</h3>
            <p className="work-spotlight__desc">
              Overhead computer vision for real-time table occupancy, 15-minute waiter alerts, and
              clearing handoffs &mdash; zero facial recognition.
            </p>
            <dl className="work-spotlight__specs">
              <div>
                <dt>Input</dt>
                <dd>Authorised dining camera feeds</dd>
              </div>
              <div>
                <dt>Alerts</dt>
                <dd>Deterministic dwell thresholds</dd>
              </div>
              <div>
                <dt>Privacy</dt>
                <dd>Zone geometry only</dd>
              </div>
            </dl>
            <SmartLink to="/restaurant-ai" className="btn btn--crimson">
              Launch Live Simulation &rarr;
            </SmartLink>
          </div>

          <SmartLink
            to="/restaurant-ai"
            className="work-spotlight__visual"
            aria-label="Open interactive Restaurant Intelligence floor simulation"
          >
            <div className="work-sim-bar">
              <span>
                <i aria-hidden="true" /> Floor Plan Preview
              </span>
              <span>Interactive &rarr;</span>
            </div>
            <div className="work-sim-floor" aria-hidden="true">
              <svg className="work-sim-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="18" y1="20" x2="48" y2="58" />
              </svg>
              <div className="work-sim-table" style={{ left: "20%", top: "38%" }}>
                <strong>T-01</strong>
                <small>Attended</small>
              </div>
              <div className="work-sim-table is-open" style={{ left: "50%", top: "24%" }}>
                <strong>T-02</strong>
                <small>Open</small>
              </div>
              <div className="work-sim-table is-alert" style={{ left: "50%", top: "62%" }}>
                <strong>T-04</strong>
                <small>15m Alert</small>
              </div>
              <div className="work-sim-table is-open" style={{ left: "80%", top: "34%" }}>
                <strong>T-03</strong>
                <small>Ready</small>
              </div>
              <div className="work-sim-table is-dashed" style={{ left: "80%", top: "70%" }}>
                <strong>T-06</strong>
                <small>Clearing</small>
              </div>
            </div>
          </SmartLink>
        </article>

        <div className="work-index" role="list" aria-label="Additional systems and engineering notes">
          {INDEX_ITEMS.map((item) => (
            <SmartLink key={item.title} to={item.to} className="work-index__row" role="listitem">
              <strong className="work-index__title">{item.title}</strong>
              <span className="work-index__meta">{item.meta}</span>
              <span className="work-index__tag">{item.tag}</span>
              <span className="work-index__arrow" aria-hidden="true">&rarr;</span>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  );
}
