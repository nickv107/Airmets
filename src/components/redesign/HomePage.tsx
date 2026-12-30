import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CoverImage } from "@/components/redesign/CoverImage";
import { HeroVideo } from "@/components/redesign/HeroVideo";
import { QuoteForm } from "@/components/redesign/QuoteForm";
import { WorkGallery } from "@/components/redesign/WorkGallery";
import { BUSINESS } from "@/lib/legal";

function AircraftArt() {
  return (
    <div className="svc-media aircraft-art" role="img" aria-label="Aircraft listing photography">
      <svg className="ph-art" viewBox="0 0 320 180" aria-hidden="true">
        <defs>
          <pattern id="aircraftArtGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.05)" />
          </pattern>
        </defs>
        <rect width="320" height="180" fill="url(#aircraftArtGrid)" />
        <path d="M20 150 H300" stroke="rgba(255,255,255,.18)" strokeDasharray="10 8" />
        <path d="M160 150 V168" stroke="#ed1c24" strokeWidth="1.5" />
        <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M160 52c5 0 8 8 8 20v14l52 26v9l-52-13v20l14 9v6l-22-5-22 5v-6l14-9v-20l-52 13v-9l52-26V72c0-12 3-20 8-20z" />
        </g>
        <g stroke="#ed1c24" strokeWidth="1.4" fill="none">
          <path d="M62 40v-12h12M258 40v-12h-12M62 140v12h12M258 140v12h-12" />
        </g>
      </svg>
    </div>
  );
}

export function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="rds">
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="rds-container hero-copy">
            <p className="eyebrow">
              <span className="dot" />
              Southern California <span className="sep">/</span> FAA Part 107 certificated remote pilot
            </p>
            <h1>
              Real estate photography, videography, and <span className="accent">aircraft listing</span> photography
              in Southern California.
            </h1>
            <div className="hero-row">
              <p className="lead">
                Ground photos and aerial coverage planned as one job. Drone stills and 4K video are added when FAA
                rules and the location allow the flight.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="/#quote">
                  Request a quote
                </Link>
                <Link className="btn btn-ghost" href="/#work">
                  View the work <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="rds-container">
            <figure className="showcase">
              <div className="showcase-bar">
                <span className="showcase-title">
                  <Image src="/redesign/logo-icon-crop.png" alt="" width={463} height={303} /> Airmets aerial work
                </span>
                <span className="showcase-tags">
                  <span>4K aerial video</span>
                  <span>Stills</span>
                  <span className="tag-red">Part 107</span>
                </span>
              </div>
              <div className="showcase-media">
                <HeroVideo />
                <div className="hud hud-tl" aria-hidden="true">
                  Aerial video
                </div>
                <figcaption className="hud hud-bl">Neighborhood aerial, Southern California</figcaption>
              </div>
            </figure>
          </div>
        </section>

        <section className="clients" aria-label="Trusted by">
          <div className="rds-container clients-inner">
            <p className="clients-label">Trusted by</p>
            <ul className="clients-logos">
              <li>
                <Image src="/redesign/njv-realty-logo.png" alt="NJV Realty" width={767} height={293} />
              </li>
            </ul>
          </div>
        </section>

        <section className="strip" aria-label="Capabilities">
          <div className="rds-container strip-inner">
            <div>
              <span className="k">Certification</span>
              <span className="v">FAA Part 107 certificated remote pilot</span>
            </div>
            <div>
              <span className="k">Drone services</span>
              <span className="v">Aerial stills and 4K video</span>
            </div>
            <div>
              <span className="k">Delivery</span>
              <span className="v">Listing-ready photo and video sets</span>
            </div>
            <div>
              <span className="k">Coverage</span>
              <span className="v">Inland Empire, Corona, LA, Palm Springs, Joshua Tree, Temecula</span>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="rds-container">
            <div className="section-head">
              <p className="eyebrow">Services</p>
              <h2>Built around the listing.</h2>
              <p className="sub">
                Real estate, aircraft, and the aerial layer that supports both. Drone coverage is confirmed only when
                the site can be flown.
              </p>
            </div>
            <div className="services">
              <article className="svc svc-feature">
                <div className="svc-media">
                  <CoverImage
                    src="/redesign/img/listing-front.webp"
                    alt="Front exterior of a two-story home photographed for a listing"
                    width={1600}
                    height={900}
                    sizes="(max-width: 720px) 100vw, 55vw"
                  />
                </div>
                <div className="svc-body">
                  <p className="svc-num">01</p>
                  <h3>Real Estate Photography & Videography</h3>
                  <p>
                    Interior, exterior, and twilight listing photos, plus aerial stills and 4K video when the property
                    can be flown.
                  </p>
                  <ul className="chips">
                    <li>Interior</li>
                    <li>Exterior</li>
                    <li>Twilight</li>
                    <li>Aerial stills</li>
                    <li>4K video</li>
                  </ul>
                  <Link className="link" href="/services/real-estate">
                    View service <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>

              <article className="svc">
                <AircraftArt />
                <div className="svc-body">
                  <p className="svc-num">02</p>
                  <h3>Aircraft Listing Photography</h3>
                  <p>
                    Exterior, cabin, flight deck, and detail coverage on the ramp or in the hangar, prepared for broker
                    pages and sales listings.
                  </p>
                  <ul className="chips">
                    <li>Exterior walkaround</li>
                    <li>Cabin</li>
                    <li>Flight deck</li>
                    <li>Details</li>
                  </ul>
                  <Link className="link" href="/services/aircraft-for-sale">
                    View service <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>

              <article className="svc">
                <div className="svc-media">
                  <CoverImage
                    src="/redesign/img/video-diamond-bar.webp"
                    alt="Frame from an aerial video over a Southern California neighborhood"
                    width={1280}
                    height={720}
                    sizes="(max-width: 720px) 100vw, 40vw"
                  />
                  <span className="media-badge">
                    <span className="dot" />
                    FAA Part 107
                  </span>
                </div>
                <div className="svc-body">
                  <p className="svc-num">03</p>
                  <h3>Drone Aerial Photography & Videography</h3>
                  <p>
                    FAA Part 107 drone stills and 4K video that support listing and facility work, plus standalone
                    aerials when a Southern California site can be flown.
                  </p>
                  <ul className="chips">
                    <li>Aerial stills</li>
                    <li>4K video</li>
                    <li>Airspace check</li>
                  </ul>
                  <Link className="link" href="/services/drone-aerial">
                    View service <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </div>

            <Link className="svc-row" href="/services/aviation-facilities">
              <span className="svc-num">04</span>
              <span className="svc-row-title">FBO, Hangar & Flight School Media</span>
              <span className="svc-row-text">
                Lobbies, ramps, hangars, and training or shop spaces, planned around badges, escorts, and access.
              </span>
              <span className="link">
                View service <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </section>

        <section className="section" id="work">
          <div className="rds-container">
            <WorkGallery />
            <p className="gallery-note">
              Aircraft and facility sets are added when the client approves public use.{" "}
              <Link className="link" href="/portfolio">
                View the full portfolio <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>

        <section className="section section-tight" id="drone">
          <div className="rds-container cert">
            <div className="cert-copy">
              <p className="eyebrow">Drone services</p>
              <h2>Every flight planned under FAA Part 107.</h2>
              <p className="sub">
                Commercial flights are conducted by a certificated remote pilot. The airspace check is finished before
                the day is confirmed, and if a location cannot be flown, the quote says so before you book.
              </p>
              <ul className="checks">
                <li>
                  <span className="ck" aria-hidden="true" />
                  <div>
                    <strong>Airspace and airport rules checked first</strong>
                    <p>LAANC or other FAA authorization is coordinated when required.</p>
                  </div>
                </li>
                <li>
                  <span className="ck" aria-hidden="true" />
                  <div>
                    <strong>Ground and aerial in one visit</strong>
                    <p>A cleared drone pass is flown during the same visit when the schedule allows.</p>
                  </div>
                </li>
                <li>
                  <span className="ck" aria-hidden="true" />
                  <div>
                    <strong>Ground-only when needed</strong>
                    <p>If a ramp or a neighborhood cannot be flown, the job stays on the ground.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="cert-visual">
              <div className="cert-card">
                <div className="cert-top">
                  <Image src="/redesign/logo-icon-crop.png" alt="" width={463} height={303} />
                  <span>Airmets flight check</span>
                </div>
                <dl>
                  <div>
                    <dt>Remote pilot</dt>
                    <dd>
                      <span className="ok" />
                      FAA Part 107 certificated
                    </dd>
                  </div>
                  <div>
                    <dt>Airspace</dt>
                    <dd>Checked before the flight is confirmed</dd>
                  </div>
                  <div>
                    <dt>Airport permission</dt>
                    <dd>Confirmed with the airport or FBO</dd>
                  </div>
                  <div>
                    <dt>Weather</dt>
                    <dd>Assessed before every mission</dd>
                  </div>
                  <div>
                    <dt>Capture</dt>
                    <dd>Aerial stills and 4K video</dd>
                  </div>
                </dl>
              </div>
              <div className="cert-photo">
                <CoverImage
                  src="/redesign/img/video-solar.webp"
                  alt="Frame from an aerial video over a building with rooftop solar"
                  width={1280}
                  height={720}
                  sizes="(max-width: 720px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="rds-container">
            <div className="section-head">
              <p className="eyebrow">How a shoot works</p>
              <h2>From first message to delivered files.</h2>
            </div>
            <ol className="steps">
              <li>
                <span className="step-n">01</span>
                <h3>Send the details</h3>
                <p>Share the airport or property address, the date, and who grants access.</p>
              </li>
              <li>
                <span className="step-n">02</span>
                <h3>Written quote</h3>
                <p>
                  Say whether you need exterior only, interiors, or a drone pass. You receive a written quote that
                  lists the files and the turnaround.
                </p>
              </li>
              <li>
                <span className="step-n">03</span>
                <h3>On-site capture</h3>
                <p>
                  Ground photos are made with professional cameras. A cleared drone pass is flown under Part 107 during
                  the same visit when the schedule allows.
                </p>
              </li>
              <li>
                <span className="step-n">04</span>
                <h3>Listing-ready delivery</h3>
                <p>You receive a culled, color-graded set for the listing, email, and social.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="quote">
          <div className="rds-container">
            <div className="quote">
              <div className="quote-glow" aria-hidden="true" />
              <div className="quote-copy">
                <p className="eyebrow">Request a quote</p>
                <h2>Tell us what you need photographed.</h2>
                <p className="sub">
                  Send the airport or the address, the date, and whether you need exterior only, interiors, or a drone
                  pass. We reply with what is included, usually within one business day.
                </p>
                <div className="contact-lines">
                  <a href={`tel:${BUSINESS.phoneTel}`}>
                    <span className="k">Call</span>
                    {BUSINESS.phone}
                  </a>
                  <a href={`mailto:${BUSINESS.email}`}>
                    <span className="k">Email</span>
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
