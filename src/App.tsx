import { useEffect, useRef } from "react";
import AuthThreshold from "./AuthThreshold";

function LilyDecal({ className = "" }: { className?: string }) {
  return (
    <svg className={`lily-decal ${className}`} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M62 112c-2-25-1-48 7-70" />
      <path d="M66 65c-13 2-22 10-28 24 14 1 24-6 28-24Z" />
      <path d="M66 77c10 0 17 5 22 15-11 1-18-4-22-15Z" />
      <path d="M69 44c-17-10-24-25-18-37 10 5 17 17 18 37Z" />
      <path d="M69 44c2-19 11-32 25-35 1 13-7 25-25 35Z" />
      <path d="M69 44c-19 0-32-7-38-20 13-4 26 3 38 20Z" />
      <path d="M69 44c15-12 29-15 42-8-7 12-21 15-42 8Z" />
      <path d="M69 44c-7-18-5-33 6-43 8 11 6 25-6 43Z" />
      <path d="M69 44c5 8 8 17 7 27" />
      <path d="M63 43c-4 8-6 16-5 23M75 43c8 5 13 12 15 21" />
      <circle cx="58" cy="67" r="1.5" />
      <circle cx="76" cy="72" r="1.5" />
      <circle cx="91" cy="65" r="1.5" />
    </svg>
  );
}

function ChapterMarginBotanical({
  side,
  tone,
}: {
  side: "left" | "right";
  tone: "gold" | "rose";
}) {
  return (
    <div className={`chapter-margin-botanical chapter-margin-${side} chapter-margin-${tone}`}>
      <LilyDecal />
      <span className="chapter-dust-motes" aria-hidden="true" />
    </div>
  );
}

function LilyBloom({ className, label }: { className: string; label: string }) {
  return (
    <svg className={`lily-bloom ${className}`} viewBox="0 0 100 72" role="img" aria-label={label}>
      <path className="lily-petal" d="M48 40C30 35 15 23 5 10c18-7 34 0 46 25Z" />
      <path className="lily-petal" d="M49 40C36 22 34 8 43 1c13 10 16 23 11 39Z" />
      <path className="lily-petal" d="M52 40C55 18 66 6 81 4c1 16-8 29-25 39Z" />
      <path className="lily-petal" d="M54 42C72 24 88 25 99 33c-8 16-24 20-44 14Z" />
      <path className="lily-petal" d="M53 43C73 43 86 54 88 68c-18 4-31-4-39-21Z" />
      <path className="lily-petal" d="M48 43C42 61 31 70 17 70c-1-16 8-26 28-31Z" />
    </svg>
  );
}

function BotanicalSeal() {
  return (
    <svg className="botanical-seal" viewBox="0 0 140 140" aria-label="ARCA botanical seal 01">
      <defs>
        <path id="seal-ring" d="M70,70 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" />
      </defs>
      <circle cx="70" cy="70" r="57" />
      <circle cx="70" cy="70" r="43" />
      <text>
        <textPath href="#seal-ring" startOffset="3%">
          ARCA · BOTANICAL SEAL 01 ·
        </textPath>
      </text>
      <path d="M68 98c-1-18 0-33 5-48M72 62c-11-6-15-15-11-24 7 4 11 12 11 24ZM72 62c3-12 10-19 20-20 0 9-7 16-20 20ZM72 62c-12 0-21-4-25-13 9-3 17 2 25 13ZM70 78c-9 2-14 7-18 16 9 0 15-5 18-16Z" />
    </svg>
  );
}

const chapters = [
  {
    numeral: "I",
    number: "01",
    title: "The Anatomy of Stillness",
    headline:
      "By day, we speak in drafts edited for the room. By night, the unguarded self finally asks for a witness.",
    poem: [
      "Not every truth was meant to echo in a crowded hall—",
      "some belong behind obsidian glass,",
      "tethered by a single thread of gold,",
      "waiting for the quiet hour when only you hold the key.",
    ],
    narrative:
      "After midnight, the rooms of the mind rearrange themselves. The practiced answers loosen; the version of you shaped for company steps quietly aside. What remains is not loneliness, but an unedited presence—the self that notices the ache beneath a good day, the hope concealed inside exhaustion, and the small truths that surface only when the noise has stopped asking them to perform.",
  },
  {
    numeral: "II",
    number: "02",
    title: "The Weight of Unspoken Things",
    headline: "What we swallow in daylight does not vanish; it waits in the dark to be named.",
    poem: [
      "You carry whole winters behind a calm face,",
      "letters never sent, storms folded into polite replies—",
      "here, nothing asks you to be lighter than you are;",
      "set the heavy ink down, and let the page hold it.",
    ],
    narrative:
      "The public world rewards the polished fragment: the bright hour, the clean conclusion, the grief already made graceful. ARCA keeps what cannot be measured or applauded—the doubt without resolution, the awe without an audience, the sorrow still learning its own shape, and the private breakthrough too tender to turn into proof.",
  },
  {
    numeral: "III",
    number: "03",
    title: "Chiaroscuro & Nocturnal Sanctuary",
    headline:
      "Shadow is not the absence of clarity—it is the frame that lets honest light survive.",
    poem: [
      "Like a night-blooming lily wired to a silent pulse,",
      "your words sleep sealed in velvet dark—",
      "untouched by algorithms, unseen by passing eyes,",
      "blooming only when your own hand warms the glass.",
    ],
    narrative:
      "Sterile white surfaces ask the mind to become efficient. This sanctuary asks it to become honest. Deep obsidian quiets the glare; candlelit amber gathers attention without demanding it. In that deliberate half-light, writing slows to the pace of recognition, and the page becomes less a tool than a room in which the inner life can breathe.",
  },
  {
    numeral: "IV",
    number: "04",
    title: "The Ritual of the Key",
    headline:
      "A threshold should feel sacred—not like a checkpoint, but like lighting a lamp in an empty room.",
    poem: [
      "One breath before the passphrase,",
      "one filament waking along the dark—",
      "the world stays locked outside the door,",
      "while everything you survived turns into art.",
    ],
    narrative:
      "Entry is treated as a small act of return. A gold conduit stirs, petals answer with restrained light, and the familiar mechanism of signing in becomes a grounding nightly ceremony. Nothing clamors for attention. The threshold simply acknowledges your presence, then opens onto the private work of remembering.",
  },
  {
    numeral: "V",
    number: "05",
    title: "Memory Outliving the Moment",
    headline:
      "Feelings fade like breath on cold glass unless you give them somewhere permanent to root.",
    poem: [
      "Years from now, you will forget the exact sound of tonight’s rain,",
      "and how fiercely you hoped through the quiet—",
      "until you open this vault and hear your younger voice",
      "whispering across the dark: I made it through.",
    ],
    narrative:
      "A life is altered in increments too quiet for memory to keep unaided. ARCA preserves the weather of those passing seasons: the late-night realization, the fear finally outgrown, the private promise kept. Structured without becoming clinical, the archive lets a future self trace the roots of change back to the nights when becoming was still invisible.",
  },
];

export default function App() {
  const storyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;

    const revealItems = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ).filter((item) => !item.closest(".chronicle-chapter"));
    const chapters = Array.from(story.querySelectorAll<HTMLElement>(".chronicle-chapter"));
    const nodes = Array.from(story.querySelectorAll<HTMLElement>(".conduit-node"));
    const dust = document.querySelector<HTMLElement>(".light-dust");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-revealed", entry.isIntersecting);
        });
      },
      { threshold: 0.1, rootMargin: "-8% 0px -14% 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const chapter = entry.target as HTMLElement;
          const index = chapters.indexOf(chapter);
          chapter.classList.toggle("is-active", entry.isIntersecting);
          nodes[index]?.classList.toggle("is-active", entry.isIntersecting);
          chapter.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
            item.classList.toggle("is-revealed", entry.isIntersecting);
          });
        });
      },
      { threshold: 0.18, rootMargin: "-22% 0px -34% 0px" },
    );
    chapters.forEach((chapter) => chapterObserver.observe(chapter));

    let frame = 0;
    const updateConduit = () => {
      const rect = story.getBoundingClientRect();
      const travel = rect.height + window.innerHeight * 0.35;
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.72 - rect.top) / travel));
      story.style.setProperty("--conduit-progress", progress.toString());

      chapters.forEach((chapter) => {
        const chapterRect = chapter.getBoundingClientRect();
        const distance = chapterRect.top + chapterRect.height / 2 - window.innerHeight / 2;
        const offset = Math.max(-12, Math.min(12, (distance / window.innerHeight) * 24));
        chapter.style.setProperty("--chapter-parallax", `${offset.toFixed(2)}px`);
      });

      const dustOffset = Math.max(-12, Math.min(12, (progress - 0.5) * -24));
      dust?.style.setProperty("--dust-parallax", `${dustOffset.toFixed(2)}px`);
      frame = 0;
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateConduit);
    };

    updateConduit();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      observer.disconnect();
      chapterObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <div className="page-shell">
      <main className="login-shell">
        <div className="ambient-light" aria-hidden="true" />
        <div className="light-dust" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="grain" aria-hidden="true" />

        <header className="masthead">
          <a className="brand" href="#" aria-label="Arca home">
            <span className="brand-mark">A</span>
            <span>ARCA</span>
          </a>
          <span className="edition">PROJECT EDITION&nbsp; / &nbsp;2026</span>
        </header>

        <section className="visual-panel" aria-label="Chiaroscuro lilies">
          <div className="botanical-image" aria-hidden="true">
            <span className="lily-glow-layer lily-glow-top" />
            <span className="lily-glow-layer lily-glow-lower" />
          </div>
          <LilyBloom className="lily-bloom-top" label="Crimson lily bloom" />
          <LilyBloom className="lily-bloom-lower" label="Rose-pearl lily bloom" />

          <svg
            className="filaments"
            viewBox="0 0 900 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="wire" x1="0" x2="1">
                <stop offset="0" stopColor="#6d3e37" stopOpacity=".1" />
                <stop offset=".55" stopColor="#d4a36a" stopOpacity=".76" />
                <stop offset="1" stopColor="#e8a2b0" stopOpacity=".35" />
              </linearGradient>
              <filter id="nodeGlow">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              className="wire wire-top"
              d="M90 690 C 235 625, 196 345, 428 326 S 650 430, 902 356"
            />
            <path
              className="wire wire-lower"
              d="M118 767 C 302 754, 330 568, 465 538 S 675 590, 902 515"
            />
            <path className="wire" d="M334 901 C 310 742, 462 682, 570 690 S 750 680, 902 633" />
            <g filter="url(#nodeGlow)">
              <circle cx="897" cy="356" r="2.5" />
              <circle cx="897" cy="515" r="2.5" />
              <circle cx="897" cy="633" r="2.5" />
            </g>
          </svg>

          <div className="caption">
            <span className="caption-line" />
            <p>No. 01 — Private Journal Archive</p>
            <span>ENCRYPTED PERSONAL VAULT</span>
          </div>
        </section>

        <AuthThreshold />
      </main>

      <section className="about-section" aria-labelledby="about-heading" ref={storyRef}>
        <div className="section-divider" data-reveal aria-hidden="true" />
        <div className="scroll-conduit" aria-hidden="true">
          <span className="conduit-progress" />
          <i className="conduit-node conduit-node-one">01</i>
          <i className="conduit-node conduit-node-two">02</i>
          <i className="conduit-node conduit-node-three">03</i>
          <i className="conduit-node conduit-node-four">04</i>
          <i className="conduit-node conduit-node-five">05</i>
          <i className="conduit-node conduit-node-six">06</i>
        </div>
        <div className="about-inner">
          {chapters.map((chapter, index) => (
            <article className="chronicle-chapter" key={chapter.number}>
              <ChapterMarginBotanical
                side={index % 2 === 0 ? "left" : "right"}
                tone={index % 2 === 0 ? "gold" : "rose"}
              />
              <header className="chapter-header">
                <p className="about-eyebrow reveal-item reveal-delay-1" data-reveal>
                  CHAPTER {chapter.numeral} — {chapter.title.toUpperCase()}
                </p>
                <h2
                  className="chapter-headline reveal-item reveal-delay-2"
                  data-reveal
                  id={index === 0 ? "about-heading" : undefined}
                >
                  “{chapter.headline}”
                </h2>
              </header>

              <div className="chapter-body">
                <div className="verse-row reveal-item reveal-delay-3" data-reveal>
                  <blockquote>
                    “
                    {chapter.poem.map((line, lineIndex) => (
                      <span key={line}>
                        {line}
                        {lineIndex < chapter.poem.length - 1 && <br />}
                      </span>
                    ))}
                    ”
                  </blockquote>
                  {index === 0 ? (
                    <BotanicalSeal />
                  ) : (
                    <span className="verse-number" aria-hidden="true">
                      {chapter.number}
                    </span>
                  )}
                </div>

                <div className="chapter-narrative reveal-item reveal-delay-4" data-reveal>
                  <LilyDecal
                    className={`chapter-lily ${index % 2 === 0 ? "chapter-lily-rose" : "chapter-lily-gold"}`}
                  />
                  <p className="story-index">{chapter.number} / FIELD NOTE</p>
                  <p>{chapter.narrative}</p>
                </div>
              </div>
            </article>
          ))}

          <article className="chronicle-chapter final-chapter">
            <ChapterMarginBotanical side="right" tone="rose" />
            <header className="chapter-header">
              <p className="about-eyebrow reveal-item reveal-delay-1" data-reveal>
                CHAPTER VI — THE ARCHITECTURE OF SOLITUDE
              </p>
              <h2 className="chapter-headline reveal-item reveal-delay-2" data-reveal>
                “Solitude becomes architecture when every detail protects the life unfolding within
                it.”
              </h2>
            </header>

            <div className="pillars" aria-label="ARCA principles">
              <article className="pillar-card reveal-item reveal-delay-3" data-reveal>
                <LilyDecal className="card-lily" />
                <span>01</span>
                <div>
                  <h3>Nocturnal Reverie</h3>
                  <p>
                    Velvet obsidian glass and warm candlelit highlights composed for unhurried
                    midnight writing.
                  </p>
                </div>
              </article>
              <article className="pillar-card reveal-item reveal-delay-4" data-reveal>
                <LilyDecal className="card-lily" />
                <span>02</span>
                <div>
                  <h3>Living Conduits</h3>
                  <p>
                    Fine gold filaments and bioluminescent petals that awaken to your focus at the
                    threshold.
                  </p>
                </div>
              </article>
              <article className="pillar-card reveal-item reveal-delay-5" data-reveal>
                <LilyDecal className="card-lily" />
                <span>03</span>
                <div>
                  <h3>Sealed Conservatory</h3>
                  <p>
                    A modular, framework-agnostic gateway crafted to guard encrypted cloud entries
                    and private archives.
                  </p>
                </div>
              </article>
            </div>

            <p className="closing-epigraph reveal-item reveal-delay-6" data-reveal>
              “Ink kept in shadow. Memory lit by soul.”
            </p>
          </article>
        </div>
      </section>

      <footer className="site-footer reveal-item" data-reveal>
        <div className="arca-creator-colophon">
          <span className="arca-colophon-filament" aria-hidden="true" />
          <p className="arca-colophon-eyebrow">ARCA · PRIVATE JOURNAL ARCHIVE · 2026</p>
          <p className="arca-colophon-quote">
            “Crafted in obsidian glass and quiet midnight hours — a personal sanctuary built to
            keep unspoken thoughts safe behind gold and shadow.”
          </p>
          <div className="arca-colophon-meta">
            <span>
              Conceived &amp; Crafted by <strong>Chereddy Mokshitha Reddy</strong>
            </span>
            <i>·</i>
            <span>2nd Year B.E. CSE · R.M.D. Engineering College</span>
            <i>·</i>
            <span>Botanical Seal No. 01–06</span>
          </div>
        </div>
      </footer>
    </div>
  );
}