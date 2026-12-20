import { useState, type CSSProperties } from "react";
import { WYNXSOL_CONFIG } from "../../config/wynxsol";

export function FoundersScene() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      className="founders-scene"
      id="scene-founders"
      aria-labelledby="founders-heading"
    >
      <div className="container">
        <div className="founders-header-row">
          <div>
            <span className="eyebrow-editorial">Leadership</span>
            <h2 className="section-heading" id="founders-heading">
              Built by{" "}
              <em className="editorial-em">engineers.</em>
            </h2>
          </div>
          <div className="founders-header-aside">
            <p className="body-copy" style={{ fontSize: "14px", maxWidth: "36ch" }}>
              Based in Islamabad, partnering with teams across Pakistan, the US, UK, and UAE.
            </p>
            <div className="founders-social-links">
              <a
                href="https://www.linkedin.com/company/wynx-sol/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
              >
                LinkedIn {"\u2197"}
              </a>
              <a
                href="https://github.com/wynxsol"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
              >
                GitHub {"\u2197"}
              </a>
            </div>
          </div>
        </div>

        <div className="founders-gallery">
          {WYNXSOL_CONFIG.founders.map((founder) => {
            const imgFailed = Boolean(failedImages[founder.id]);
            const photoVars = {
              "--photo-pos": founder.photoPosition,
              "--photo-scale": String(founder.photoScale),
            } as CSSProperties;

            return (
              <article key={founder.id} className="founder-card">
                <div className="founder-portrait-frame">
                  {!imgFailed ? (
                    <img
                      src={founder.photoPath}
                      alt={`${founder.name}, ${founder.role} at WynxSol`}
                      width={founder.photoWidth}
                      height={founder.photoHeight}
                      className="founder-portrait-img"
                      style={photoVars}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [founder.id]: true,
                        }))
                      }
                    />
                  ) : (
                    <div className="founder-portrait-fallback" aria-hidden="true">
                      <span>{founder.initials}</span>
                    </div>
                  )}
                  <div className="founder-portrait-vignette" aria-hidden="true" />
                </div>

                <div className="founder-meta">
                  <div className="founder-role">{founder.role}</div>
                  <h3 className="founder-name">{founder.name}</h3>
                  <p className="founder-focus">{founder.focus}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
