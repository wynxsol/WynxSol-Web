import { HOMEPAGE_FAQS } from "../../data/services";
import { SmartLink } from "../shell/SmartLink";

export function FaqScene() {
  return (
    <section
      className="faq-scene"
      id="scene-faq"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq-grid">
          <div className="faq-aside">
            <span className="eyebrow-editorial">FAQ</span>
            <h2 className="section-heading" id="faq-heading" style={{ marginBottom: "0.85rem" }}>
              Common <em className="editorial-em">questions.</em>
            </h2>
            <p className="body-copy" style={{ fontSize: "14px", maxWidth: "36ch" }}>
              How we scope, build, and ship AI and software systems for global teams.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1.25rem" }}>
              <SmartLink to="/services" className="btn btn--outline btn--sm">
                Services &rarr;
              </SmartLink>
              <SmartLink to="/about" className="btn btn--outline btn--sm">
                About WynxSol
              </SmartLink>
            </div>
          </div>

          <div className="faq-list">
            {HOMEPAGE_FAQS.map((faq, index) => (
              <details key={faq.question} className="faq-item" open={index === 0}>
                <summary className="faq-summary">{faq.question}</summary>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
