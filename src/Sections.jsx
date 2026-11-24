import {
  ArrowUpRight,
  Camera,
  FolderTree,
  ShieldCheck,
  Lock,
  KeyRound,
  Smartphone,
  Gift,
  Check,
  Mail,
  Users,
  MessageCircle,
  AtSign,
  ThumbsUp,
  Phone,
} from "lucide-react";
import "./sections.css";

export const WA_NUMBER = "917795431177";
export const wa = (text = "Hi Yukshya!") =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const waProps = { target: "_blank", rel: "noreferrer" };

const FULL_SITE = "https://yykshya-website.vercel.app";

/* ---------------------------------------------------------
   WHAT'S NEW
--------------------------------------------------------- */
export function Updates() {
  const items = [
    {
      icon: <Camera size={20} />,
      tone: "pink",
      title: "Photo → PDF",
      text: (
        <>
          Type <code>make pdf</code>, send your photos one by one, then send{" "}
          <code>done</code>. Yukshya stitches them into one clean PDF. Great
          for handwritten notes: up to 20 pages, automatically compressed.
        </>
      ),
    },
    {
      icon: <FolderTree size={20} />,
      tone: "green",
      title: "Subject categories",
      text: (
        <>
          Type <code>categories</code> to see every file grouped by subject:
          Physics, Chemistry, Maths and more, sorted for you automatically.
        </>
      ),
    },
    {
      icon: <ShieldCheck size={20} />,
      tone: "yellow",
      title: "Smarter & more reliable",
      text: (
        <>
          Yukshya only keeps real study material, so selfies and random photos
          are politely turned away. Files come back instantly, and one command
          saves exactly once: no more duplicates.
        </>
      ),
    },
  ];

  return (
    <section className="x-section x-alt" id="updates">
      <div className="x-heading">
        <div className="eyebrow">LATEST UPDATES</div>
        <h2>
          What's new.
          <br />
          <span>Always improving.</span>
        </h2>
        <p>Yukshya keeps getting better. Here's the latest batch of upgrades.</p>
      </div>

      <div className="x-grid x-grid-3">
        {items.map((it) => (
          <article key={it.title} className={`x-card x-${it.tone} tilt`}>
            <div className="x-icon">{it.icon}</div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   SECURITY
--------------------------------------------------------- */
export function Security() {
  const flow = ["You send a file", "Encrypted instantly", "Secure cloud vault", "Only you decrypt"];

  const points = [
    {
      icon: <KeyRound size={19} />,
      title: "Locked to your number",
      text: "Files are tied to the WhatsApp number that saved them. No other student can list, open or retrieve anything you've stored.",
    },
    {
      icon: <Lock size={19} />,
      title: "Encrypted before storage",
      text: "Files are encrypted the moment they arrive, before anything is written to storage. What's stored is unreadable ciphertext, never your original file.",
    },
    {
      icon: <ShieldCheck size={19} />,
      title: "Secure cloud vault",
      text: "Encrypted at rest, isolated per user, with strict access controls and no public exposure.",
    },
    {
      icon: <Smartphone size={19} />,
      title: "WhatsApp E2E in transit",
      text: "Messages from your phone to Yukshya are protected end-to-end by WhatsApp itself. Encryption layered on encryption.",
    },
  ];

  return (
    <section className="x-section" id="security">
      <div className="x-heading">
        <div className="eyebrow">PRIVACY &amp; SECURITY</div>
        <h2>
          Built secure.
          <br />
          <span>Stays secure.</span>
        </h2>
        <p>
          Your study notes belong to you. Every file is encrypted before it is
          stored, and kept isolated to your own number.
        </p>
      </div>

      <div className="sec-hero tilt">
        <div className="sec-badge">AES-256-GCM</div>
        <h3>Bank-grade encryption on every single file.</h3>
        <p>
          Every file you save is encrypted with <strong>AES-256-GCM</strong>,
          the same standard banks and password managers rely on. Without your
          unique key, the stored data is unreadable. Even a full copy of the
          database would reveal nothing.
        </p>

        <ol className="sec-flow">
          {flow.map((step, i) => (
            <li key={step}>
              <span>{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="x-grid x-grid-4">
        {points.map((p) => (
          <article key={p.title} className="sec-point tilt">
            <div className="x-icon small">{p.icon}</div>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </article>
        ))}
      </div>

      <p className="sec-note">
        <Check size={14} /> Encrypted at rest. Isolated per student. We never
        sell your data.
      </p>
    </section>
  );
}

/* ---------------------------------------------------------
   REFERRAL
--------------------------------------------------------- */
export function Referral() {
  const steps = [
    {
      n: "01",
      title: "Be on a paid plan",
      text: (
        <>
          Your code only works once you're a paying member (any plan). Type{" "}
          <code>refer</code> to see your unique 6-character code.
        </>
      ),
    },
    {
      n: "02",
      title: "Send it to one friend",
      text: (
        <>
          They type <code>ref YOURCODE</code> in their own chat with Yukshya.
          They don't need to have paid.
        </>
      ),
    },
    {
      n: "03",
      title: "You both get 7 days",
      text: "The moment they apply it, 7 free days are added to both accounts. Then the code is used up.",
    },
  ];

  const rules = [
    "You must be on a paid plan for your code to work. Codes from trial accounts are not active.",
    "Type refer in your chat with Yukshya to see your unique 6-character code.",
    "Your friend types ref YOURCODE in their own chat. They do not need to have paid.",
    "You both get 7 free days immediately, added on top of whatever time you already have.",
    "A code works once. After one friend uses it, that code is spent.",
    "One reward per person, ever, whether you refer someone or get referred.",
    "There is no deadline and nothing to claim. Days appear straight away.",
    "Referring yourself, or using fake or duplicate numbers, will not count.",
  ];

  return (
    <section className="x-section x-alt" id="referral">
      <div className="x-heading">
        <div className="eyebrow">INVITE FRIENDS</div>
        <h2>
          How referrals work.
          <br />
          <span>Both of you win.</span>
        </h2>
        <p>
          Bring a friend, get free days. It's tracked automatically, so there's
          nothing to claim.
        </p>
      </div>

      <div className="x-grid x-grid-3">
        {steps.map((s) => (
          <article key={s.n} className="ref-step tilt">
            <span className="ref-num">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>

      <div className="ref-banner">
        <Gift size={22} />
        <div>
          <strong>7 free days for you. 7 free days for your friend.</strong>
          <span>Added the instant the code is applied. No waiting, no deadline.</span>
        </div>
      </div>

      <details className="ref-rules">
        <summary>Referral rules</summary>
        <ol>
          {rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </details>
    </section>
  );
}

/* ---------------------------------------------------------
   FAQ
--------------------------------------------------------- */
const FAQS = [
  {
    q: "Is the free trial really free?",
    a: "Yes. 7 days, every feature, no card needed. Just message Yukshya on WhatsApp and your trial begins. After 7 days you pick a plan (from ₹19) or just stop. Nothing is charged automatically.",
  },
  {
    q: "What file types can I save?",
    a: "PDF, DOCX, PPTX, XLSX, JPG and PNG. You can send files up to 50 MB. Large PDFs are compressed automatically so they can be sent back to you on WhatsApp. If you send something unsupported, the bot will let you know.",
  },
  {
    q: 'How does "make pdf" work?',
    a: 'Type "make pdf", then send your photos one at a time (up to 20). When you\'re done, send "done" and Yukshya combines them into a single PDF, automatically resized and compressed. Send "cancel" any time to stop.',
  },
  {
    q: "Is my data really safe?",
    a: "Yes. Every file you save is encrypted with AES-256-GCM before it reaches storage, and files are isolated per user so no other student can see yours. If the database were ever stolen, the contents would be unreadable ciphertext. WhatsApp's own end-to-end encryption protects messages in transit.",
  },
  {
    q: "How does the AI work?",
    a: 'When you type "explain" or "ask", the AI reads YOUR specific file and answers from what\'s actually in your notes, not random Google answers. It\'s personalised to your study material.',
  },
  {
    q: "How do I pay?",
    a: 'Type "pay" and the bot shows the three plans: Blue ₹19 for 30 days, Gray ₹39 for 90 days, Black ₹49 for 120 days. Reply 1, 2 or 3 and you get a Razorpay link (cards, UPI, netbanking). Access unlocks automatically. Or send "pay upi" to pay the UPI ID directly and submit the transaction ID with "paid".',
  },
  {
    q: "What's the difference between Blue, Gray and Black?",
    a: "Only how long they last. Every plan has exactly the same features: unlimited saves, AI explanations, photo to PDF, everything. Longer plans work out cheaper per day. Renew any time and new days are added on top of whatever you have left, so you never lose time by renewing early.",
  },
  {
    q: "How does the referral system work?",
    a: 'Once you\'re on a paid plan, type "refer" to get your 6-character code. Your friend types "ref YOURCODE" in their own chat and you both instantly get 7 free days. Each code works once, and it\'s one reward per person.',
  },
  {
    q: "Which commands should I start with?",
    a: 'Send a file with "save <name>", then try "list", "explain <name>" and "ask <name>: your question". Type "help" at any time to see every command.',
  },
];

export function Faq() {
  return (
    <section className="x-section" id="faq">
      <div className="x-heading">
        <div className="eyebrow">QUESTIONS</div>
        <h2>
          Frequently asked.
          <br />
          <span>Quickly answered.</span>
        </h2>
        <p>Everything students ask before trying it.</p>
      </div>

      <div className="faq-list">
        {FAQS.map((f) => (
          <details key={f.q} className="faq-item">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   CONNECT
--------------------------------------------------------- */
export function Connect() {
  const links = [
    {
      icon: <MessageCircle size={20} />,
      tone: "green",
      title: "Chat with the bot",
      sub: "Start your free trial",
      cta: "Open WhatsApp",
      href: wa("hi"),
    },
    {
      icon: <Users size={20} />,
      tone: "pink",
      title: "Support group",
      sub: "Updates & community",
      cta: "Join group",
      href: "https://chat.whatsapp.com/K4f3cnDUDkg6jSKyasQa42?mode=gi_t",
    },
    {
      icon: <AtSign size={20} />,
      tone: "lavender",
      title: "Instagram",
      sub: "Behind the scenes",
      cta: "Follow us",
      href: "https://www.instagram.com/yukshyabot",
    },
    {
      icon: <ThumbsUp size={20} />,
      tone: "blue",
      title: "Facebook",
      sub: "Updates & community",
      cta: "Like page",
      href: "https://www.facebook.com/share/1FbhJ76A3Z/",
    },
    {
      icon: <Mail size={20} />,
      tone: "yellow",
      title: "Email",
      sub: "yukshyabot@gmail.com",
      cta: "Send mail",
      href: "mailto:yukshyabot@gmail.com",
    },
    {
      icon: <Phone size={20} />,
      tone: "green",
      title: "Direct support",
      sub: "+91 87924 72747",
      cta: "Call / message",
      href: "tel:+918792472747",
    },
  ];

  return (
    <section className="x-section x-alt" id="connect">
      <div className="x-heading">
        <div className="eyebrow">STAY IN TOUCH</div>
        <h2>
          Connect with
          <br />
          <span>Yukshya.</span>
        </h2>
        <p>Find us where you already are.</p>
      </div>

      <div className="x-grid x-grid-3">
        {links.map((l) => (
          <a
            key={l.title}
            href={l.href}
            className={`conn-card x-${l.tone} tilt`}
            {...(l.href.startsWith("http") ? waProps : {})}
          >
            <div className="x-icon small">{l.icon}</div>
            <div className="conn-text">
              <h4>{l.title}</h4>
              <span>{l.sub}</span>
            </div>
            <em>
              {l.cta} <ArrowUpRight size={14} />
            </em>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   POLICIES (summary + link to the full text)
--------------------------------------------------------- */
export function Policies() {
  const docs = [
    {
      title: "Privacy Policy",
      href: `${FULL_SITE}/#privacy-doc`,
      points: [
        "We store your WhatsApp number, your email (only if you add one), the files you save and your payment records.",
        "Files are encrypted before they are saved. We do not sell your data.",
        "Delete everything any time with the delete account command.",
        "Your rights under India's DPDP Act, 2023 are covered in full.",
      ],
    },
    {
      title: "Terms of Service",
      href: `${FULL_SITE}/#terms-doc`,
      points: [
        "Use Yukshya for your own study material only.",
        "Don't save illegal content or share your account.",
        "AI answers can be wrong. Always double-check anything important.",
        "You must be 18+, or have a parent or guardian's consent.",
      ],
    },
    {
      title: "Refund Policy",
      href: `${FULL_SITE}/#refund-doc`,
      points: [
        "The 7-day free trial lets you test everything before paying.",
        "A full refund is given if you paid and your access did not unlock.",
        "Email yukshyabot@gmail.com within 48 hours with your transaction ID.",
        "Refunds go back to your original payment method.",
      ],
    },
  ];

  return (
    <section className="x-section" id="legal">
      <div className="x-heading">
        <div className="eyebrow">THE FINE PRINT</div>
        <h2>
          Policies you can
          <br />
          <span>actually read.</span>
        </h2>
        <p>Written plainly, with no lawyer talk hiding what we do.</p>
      </div>

      <div className="x-grid x-grid-3">
        {docs.map((d) => (
          <article key={d.title} className="policy-card tilt">
            <h3>{d.title}</h3>
            <ul>
              {d.points.map((p) => (
                <li key={p}>
                  <Check size={13} />
                  {p}
                </li>
              ))}
            </ul>
            <a href={d.href} className="secondary-button" {...waProps}>
              Read full policy <ArrowUpRight size={15} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}