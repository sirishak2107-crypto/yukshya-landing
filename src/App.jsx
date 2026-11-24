import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  Clock3,
  FileText,
  MessageCircle,
  Sparkles,
  Check,
  Menu,
  X,
  Copy,
  Gift,
} from "lucide-react";
import "./App.css";
import "./interactions.css";
import StudyTools from "./StudyTools";
import {
  wa,
  Updates,
  Security,
  Referral,
  Faq,
  Connect,
  Policies,
} from "./Sections";

const waProps = { target: "_blank", rel: "noreferrer" };


/* ---------- Plans (same features, only duration differs) ---------- */
const PLAN_FEATURES = [
  "Every feature, no limits",
  "Unlimited saves & AI Q&A",
  "Photo → PDF & categories",
];

const PLANS = [
  {
    tag: "JUST TRYING IT OUT",
    name: "Free trial",
    tier: "7 days · no card needed",
    price: "0",
    blurb: "Every feature unlocked for a full week. Pick a plan only when it ends.",
    perks: ["Every feature unlocked", "No credit card", "Nothing charged automatically"],
    cta: "Get started",
    msg: "Hi Yukshya! I'd like to start the 7-day free trial.",
  },
  {
    tag: "YOUR STUDY COMPANION",
    name: "30 days",
    tier: "Blue Access · Seeker",
    price: "19",
    blurb: "One month of organised studying.",
    perks: [...PLAN_FEATURES, "Best for trying a full month"],
    cta: "Start with Blue",
    msg: "Hi Yukshya! I'd like the Blue plan (30 days, ₹19).",
    featured: "MOST FLEXIBLE",
  },
  {
    tag: "STUDY FOR THE LONG RUN",
    name: "90 days",
    tier: "Gray Access · Scholar",
    price: "39",
    blurb: "A full semester, with one less thing to worry about.",
    perks: [...PLAN_FEATURES, "Covers you through exams"],
    cta: "Get Gray",
    msg: "Hi Yukshya! I'd like the Gray plan (90 days, ₹39).",
  },
  {
    tag: "THE BEST VALUE",
    name: "120 days",
    tier: "Black Access · Sage",
    price: "49",
    blurb: "Four months of study organisation.",
    perks: [...PLAN_FEATURES, "Longest stretch, fewest renewals"],
    cta: "Get Black",
    msg: "Hi Yukshya! I'd like the Black plan (120 days, ₹49).",
  },
];

/* ---------- Bot commands (26) ---------- */
const COMMAND_GROUPS = [
  {
    title: "Files",
    tone: "pink",
    items: [
      ["save <n>", "Save a file with a custom name"],
      ["force save <n>", "Save even if the AI is unsure"],
      ["send <n>", "Get a saved file back"],
      ["send <n> <page>", "One PDF page as an image"],
      ["save <n> <page>", "Save one page as its own file"],
      ["list", "See all your saved files"],
      ["categories", "Your files grouped by subject"],
      ["make pdf", "Turn photos into one PDF"],
      ["rename <old> <new>", "Change a file's name"],
      ["delete <n>", "Remove a file permanently"],
      ["cancel", "Stop whatever is running right now"],
    ],
  },
  {
    title: "AI",
    tone: "green",
    items: [
      ["explain <n>", "AI summarises your file"],
      ["ask <n>: question", "Answers from your own notes"],
      ["study <n>: question", "Videos & websites on that topic"],
      ["weak", "Files you haven't revised lately"],
    ],
  },
  {
    title: "Account & payment",
    tone: "yellow",
    items: [
      ["stat", "Days left, expiry & file count"],
      ["pay", "See the three plans"],
      ["pay upi", "UPI ID for direct payment"],
      ["paid <txn_id>", "Submit UPI transaction ID"],
      ["email <your@email>", "Register or change your email"],
    ],
  },
  {
    title: "Other",
    tone: "blue",
    items: [
      ["refer", "Get your referral code"],
      ["ref <CODE>", "Apply a friend's code"],
      ["privacy", "What we store & your rights"],
      ["delete account", "Erase everything, permanently"],
      ["support", "Help, group link, contact"],
      ["help", "Show command list anytime"],
    ],
  },
];

const ALL_COMMANDS_TEXT = COMMAND_GROUPS.map(
  (g) =>
    `${g.title}\n` + g.items.map(([c, d]) => `${c} — ${d}`).join("\n")
).join("\n\n");

/* ---------- Cursor tilt for any element with the "tilt" class ---------- */
function useTilt() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduce) return;

    const MAX = 7; // max tilt in degrees
    const cleanups = [];

    document.querySelectorAll(".tilt").forEach((el) => {
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${x * MAX * 2}deg`);
        el.style.setProperty("--rx", `${-y * MAX * 2}deg`);
      };
      const leave = () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState("");
  useTilt();

  const closeMenu = () => setMenuOpen(false);

  const copyText = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1600);
    } catch {
      /* clipboard blocked — ignore */
    }
  };

  return (
    <div className="website">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#top" className="brand">
          <span className="brand-icon">y.</span>
          <span>yukshya</span>
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#commands">Commands</a>
          <a href="#how">How it works</a>
          <a href="#focus">Study space</a>
          <a href="#security">Security</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>

        <a
          href={wa("Hi Yukshya! I'd like to try it.")}
          className="nav-cta"
          {...waProps}
        >
          Try Yukshya <ArrowUpRight size={16} />
        </a>

        <button
          className="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {menuOpen && (
          <div className="mobile-nav">
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#commands" onClick={closeMenu}>Commands</a>
            <a href="#how" onClick={closeMenu}>How it works</a>
            <a href="#focus" onClick={closeMenu}>Study space</a>
            <a href="#security" onClick={closeMenu}>Security</a>
            <a href="#pricing" onClick={closeMenu}>Pricing</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a
              href={wa("Hi Yukshya! I'd like to try it.")}
              className="mobile-nav-cta"
              onClick={closeMenu}
              {...waProps}
            >
              Try Yukshya <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot"></span>
              YOUR STUDY COMPANION
            </div>

            <h1>
              Your notes.
              <br />
              Your chaos.
              <br />
              <span className="headline-highlight">Our solution.</span>
            </h1>

            <p className="hero-description">
              Meet your little study companion on WhatsApp.
              Save notes, ask questions, find files, and
              make studying feel a little less overwhelming.
            </p>

            <div className="hero-buttons">
              <a
                href={wa("Hi Yukshya! I want to start studying.")}
                className="primary-button"
                {...waProps}
              >
                Start studying <ArrowUpRight size={18} />
              </a>

              <a href="#how" className="secondary-button">
                See how it works
              </a>
            </div>

            <div className="hero-note">
              <Check size={15} />
              No app downloads. No complicated setup.
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="hero-sticker sticker-star">✳</div>
            <div className="hero-sticker sticker-heart">♡</div>

            {/* CHAT WINDOW */}
            <div className="chat-card">
              <div className="chat-header">
                <div className="chat-avatar">y.</div>
                <div>
                  <div className="chat-name">Yukshya</div>
                  <div className="chat-status">
                    <span></span> your study buddy
                  </div>
                </div>
                <div className="chat-menu">•••</div>
              </div>

              <div className="chat-body">
                <div className="chat-date">TODAY</div>

                <div className="message user-message">
                  Save this for my DBMS exam!
                </div>

                <div className="file-message">
                  <div className="file-icon">
                    <FileText size={20} />
                  </div>
                  <div>
                    <strong>DBMS_notes.pdf</strong>
                    <small>PDF · 2.4 MB</small>
                  </div>
                  <Check size={15} className="file-check" />
                </div>

                <div className="message bot-message">
                  Got it! Your notes are safe with me ✨
                  <br />
                  <br />
                  Want me to summarise a chapter
                  or help you revise?
                </div>

                <div className="message user-message short">
                  Explain normalization
                </div>

                <div className="typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="chat-input">
                <span>Message Yukshya...</span>
                <div className="send-button">↑</div>
              </div>
            </div>

            {/* FLOATING CARDS */}
            <div className="floating-card saved-card">
              <div className="saved-icon">
                <BookOpen size={19} />
              </div>
              <div>
                <strong>Notes saved!</strong>
                <small>Your digital library</small>
              </div>
              <span className="saved-check">✓</span>
            </div>

            <div className="floating-card ai-card">
              <div className="ai-icon">
                <Sparkles size={18} />
              </div>
              <div>
                <strong>AI study mode</strong>
                <small>Ask anything ✦</small>
              </div>
            </div>

            <div className="floating-card focus-card">
              <Clock3 size={17} />
              <span>25:00</span>
              <small>focus time</small>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="trust-strip">
          <div className="trust-item">
            <MessageCircle size={17} />
            <span>Lives on WhatsApp</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <Brain size={17} />
            <span>AI-powered studying</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <FileText size={17} />
            <span>Your files, organised</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <Sparkles size={17} />
            <span>Made for student life</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <Gift size={17} />
            <span>7 days free</span>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features-section" id="features">
          <div className="section-heading">
            <div className="eyebrow">A LITTLE MORE ORGANISED</div>
            <h2>
              Studying, but make
              <br />
              <span>it easier.</span>
            </h2>
            <p>
              Everything you need for your study life,
              tucked into one tiny corner of the internet.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card feature-pink tilt">
              <div className="feature-top">
                <span className="feature-label">01 / YOUR LIBRARY</span>
                <div className="feature-icon">
                  <BookOpen size={20} />
                </div>
              </div>
              <h3>Never lose<br />your notes again.</h3>
              <p>
                Send documents, photos, PDFs and notes.
                Yukshya keeps them organised so they're
                easy to find when you need them.
              </p>
              <div className="mini-files">
                <div className="mini-file">
                  <span className="mini-file-type pdf">PDF</span>
                  DBMS Notes
                  <span>↗</span>
                </div>
                <div className="mini-file">
                  <span className="mini-file-type img">IMG</span>
                  Maths Formulae
                  <span>↗</span>
                </div>
              </div>
            </article>

            <article className="feature-card feature-green tilt">
              <div className="feature-top">
                <span className="feature-label">02 / AI BRAIN</span>
                <div className="feature-icon">
                  <Brain size={20} />
                </div>
              </div>
              <h3>Ask. Understand.<br />Actually learn.</h3>
              <p>
                Get explanations, summaries, answers and
                help understanding difficult concepts.
              </p>
              <a
                href={wa("Explain this like I'm a beginner...")}
                className="ai-preview"
                {...waProps}
              >
                <Sparkles size={15} />
                <span>Explain this like I'm a beginner...</span>
                <ArrowUpRight size={15} />
              </a>
            </article>

            <article className="feature-card feature-yellow tilt">
              <div className="feature-top">
                <span className="feature-label">03 / ALWAYS AROUND</span>
                <div className="feature-icon">
                  <MessageCircle size={20} />
                </div>
              </div>
              <h3>Your study buddy<br />is one message away.</h3>
              <p>
                No new app to download. No complicated
                dashboard. Just open WhatsApp and go.
              </p>
              <a
                href={wa("Hi Yukshya!")}
                className="whatsapp-preview"
                {...waProps}
              >
                <span className="whatsapp-dot"></span>
                Available on WhatsApp
              </a>
            </article>
          </div>
        </section>

        {/* COMMANDS */}
        <section className="commands-section" id="commands">
          <div className="section-heading">
            <div className="eyebrow">THE MANUAL</div>
            <h2>
              Every command,
              <br />
              <span>in one place.</span>
            </h2>
            <p>
              Type any of these in your WhatsApp chat with Yukshya.
              No menus, no buttons. Tap a command to copy it.
            </p>
          </div>

          <div className="commands-grid">
            {COMMAND_GROUPS.map((group) => (
              <div
                key={group.title}
                className={`command-group command-${group.tone} tilt`}
              >
                <div className="command-group-head">
                  <h3>{group.title}</h3>
                  <span>{group.items.length}</span>
                </div>

                <ul>
                  {group.items.map(([cmd, desc]) => (
                    <li key={cmd}>
                      <button
                        type="button"
                        className="command-item"
                        onClick={() => copyText(cmd, cmd)}
                        title="Click to copy"
                      >
                        <code>{cmd}</code>
                        <span>{desc}</span>
                        {copied === cmd ? (
                          <em>Copied!</em>
                        ) : (
                          <Copy size={13} />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="commands-footer">
            <button
              type="button"
              className="secondary-button"
              onClick={() => copyText(ALL_COMMANDS_TEXT, "all")}
            >
              {copied === "all" ? (
                <>Copied! <Check size={16} /></>
              ) : (
                <>Copy command list <Copy size={16} /></>
              )}
            </button>
            <a
              href={wa("help")}
              className="primary-button"
              {...waProps}
            >
              Try "help" on WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <Updates />

        {/* HOW IT WORKS */}
        <section className="how-section" id="how">
          <div className="how-heading">
            <div className="eyebrow">LESS FUSS, MORE FOCUS</div>
            <h2>Four steps.<br /><span>That's literally it.</span></h2>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-number">01</div>
              <div className="step-illustration step-one">
                <FileText size={35} />
                <span className="step-sparkle">✳</span>
              </div>
              <h3>Send</h3>
              <p>Send your notes, files, photos or questions on WhatsApp.</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-number">02</div>
              <div className="step-illustration step-two">
                <BookOpen size={35} />
              </div>
              <h3>Save</h3>
              <p>Your study materials are stored and organised for you.</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-number">03</div>
              <div className="step-illustration step-three">
                <Brain size={35} />
              </div>
              <h3>Ask</h3>
              <p>Ask AI to explain, summarise or answer questions.</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-number">04</div>
              <div className="step-illustration step-four">
                <Sparkles size={35} />
              </div>
              <h3>Learn</h3>
              <p>Spend less time searching and more time understanding.</p>
            </div>
          </div>
        </section>

        {/* STUDY SPACE TEASER */}
        <section className="study-space" id="focus">
          <div className="study-space-content">
            <div className="eyebrow">YOUR LITTLE PRODUCTIVITY CORNER</div>
            <h2>
              Not just a chatbot.
              <br />
              <span>A whole study vibe.</span>
            </h2>
            <p>
              Take a break from the chaos. Plan your tasks,
              start a focus session, spin the subject wheel
              and make your study space yours.
            </p>
            <a href="#study-tools" className="primary-button">
              Explore study tools <ArrowUpRight size={18} />
            </a>
          </div>

          <a
            href="#study-tools"
            className="study-space-preview tilt"
            aria-label="Explore study tools"
          >
            <div className="preview-header">
              <div className="preview-dots">
                <span></span><span></span><span></span>
              </div>
              <span>my study space</span>
              <Sparkles size={15} />
            </div>

            <div className="preview-body">
              <div className="preview-greeting">
                <small>MONDAY AFTERNOON ✳</small>
                <h3>Let's get things<br />done, shall we?</h3>
              </div>

              <div className="preview-widgets">
                <div className="preview-timer">
                  <Clock3 size={17} />
                  <span>25:00</span>
                  <small>FOCUS</small>
                </div>

                <div className="preview-task">
                  <small>TODAY'S TASKS</small>
                  <div><Check size={13} /> Revise DBMS</div>
                  <div className="task-unchecked">○ Finish assignment</div>
                </div>
              </div>

              <div className="preview-mascot">
                <span>૮ ˶ᵔ ᵕ ᵔ˶ ა</span>
                <small>you've got this!</small>
              </div>
            </div>
          </a>
        </section>

        {/* STUDY TOOLS */}
        <section className="tools-section" id="study-tools">
          <div className="tools-heading">
            <div className="eyebrow">YOUR STUDY SPACE</div>
            <h2>Your brain deserves<br /><span>a better workspace.</span></h2>
          </div>

          <StudyTools />
        </section>

        <Security />

        {/* PRICING */}
        <section className="pricing-section" id="pricing">
          <div className="eyebrow">SIMPLE &amp; STUDENT-FRIENDLY</div>
          <h2>More studying.<br /><span>Less spending.</span></h2>
          <p className="pricing-description">
            Start with a 7-day free trial. Pick a plan when you're ready, from just ₹19.
          </p>

          <div className="pricing-cards">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`price-card tilt ${p.featured ? "price-featured" : ""}`}
              >
                {p.featured && <div className="popular-tag">{p.featured}</div>}
                <small>{p.tag}</small>
                <h3>{p.name}</h3>
                <div className="price-tier">{p.tier}</div>
                <div className="price">
                  ₹{p.price}
                </div>
                <p>{p.blurb}</p>
                <ul className="price-features">
                  {p.perks.map((perk) => (
                    <li key={perk}>
                      <Check size={13} /> {perk}
                    </li>
                  ))}
                </ul>
                <a
                  href={wa(p.msg)}
                  className={p.featured ? "primary-button" : "secondary-button"}
                  {...waProps}
                >
                  {p.cta} <ArrowUpRight size={16} />
                </a>
              </div>
            ))}
          </div>

          <p className="pricing-footnote">
            Same features in every plan. Only the duration changes. Renew any
            time and new days are added to whatever you have left. Pay by
            card, UPI or netbanking through Razorpay.
          </p>
          <div className="pricing-gift">
            <Gift size={16} />
            <span>
              <strong>Refer one friend and you both get 7 free days.</strong>
            </span>
          </div>
        </section>

        <Referral />
        <Faq />
        <Connect />
        <Policies />

        {/* FINAL CTA */}
        <section className="final-cta">
          <div className="cta-decoration">✳</div>
          <div className="eyebrow">READY WHEN YOU ARE</div>
          <h2>Let's make studying<br />feel a little lighter.</h2>
          <p>Your notes are waiting. Your study buddy is too.</p>
          <a href={wa("Hi Yukshya!")} className="cta-button" {...waProps}>
            Say hi to Yukshya <ArrowUpRight size={18} />
          </a>
          <div className="cta-bottom-note">Made for students, with a little love ♡</div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#top" className="brand">
          <span className="brand-icon">y.</span>
          <span>yukshya</span>
        </a>
        <span>Made for your study life. © 2026</span>
        <div className="footer-links">
          <a href="#security">Security</a>
          <a href="#legal">Policies</a>
          <a href="#connect">Contact</a>
          <a href="https://www.instagram.com/yukshyabot" {...waProps}>
            Instagram ↗
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;