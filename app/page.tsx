import Image from "next/image";
import Accounts from "@/components/Accounts";
import BonusWallet from "@/components/BonusWallet";
import Greeting from "@/components/Greeting";
import Intro from "@/components/Intro";
import PointerEffects from "@/components/PointerEffects";
import Projects from "@/components/Projects";
import Reveals from "@/components/Reveals";
import ThemeToggle from "@/components/ThemeToggle";
import TransferForm from "@/components/TransferForm";
import { OpenWalletLink, WalletProvider } from "@/components/WalletProvider";
import { CheckIcon, GitHubIcon, LinkedInIcon, MailIcon, SealIcon } from "@/components/icons";
import { CREDENTIALS, FACTS, SKILLS, STATEMENTS, STATS } from "@/lib/data";
import { DEV_CV, GITHUB, LINKEDIN, SHOW_CV_BUTTONS, external } from "@/lib/links";

function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="logo">
          <span className="logo-mark" aria-hidden="true">cf</span>
          <span>charlene.bank</span>
        </a>
        <nav aria-label="Main" className="nav">
          <a href="#accounts">Accounts</a>
          <a href="#transactions">Projects</a>
          <a href="#statements">Experience</a>
          <a href="#verified">Credentials</a>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="btn btn-dark header-cta" href="#contact">
            <MailIcon />
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}

function MemberCard() {
  return (
    <div className="float">
      <div className="scroll-tilt">
        <div className="cursor-tilt">
          <div className="member" role="img" aria-label="Charlene's member card">
            <div className="member-shine" />
            <div className="member-top">
              <span className="member-brand">charlene.bank</span>
              <span className="member-badge">Two wallets + bonus</span>
            </div>
            <svg width="46" height="36" viewBox="0 0 46 36">
              <rect x="1" y="1" width="44" height="34" rx="7" fill="#E8D7A8" stroke="#B89A5C" />
              <path d="M1 12h14M1 24h14M31 12h14M31 24h14M15 1v34M31 1v34" stroke="#B89A5C" strokeWidth="1.4" />
            </svg>
            <div>
              <p className="member-name">CHARLENE J. FERNANDEZ</p>
              <p className="member-info">
                <span>Member since 2023</span>
                <span>Valid thru: open to work</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="wrap hero">
      <div className="hero-copy">
        <p className="greeting">
          <span className="pulse" aria-hidden="true" />
          <span>
            <Greeting />
          </span>
        </p>
        <h1>
          <span>Bank</span> <span>on</span> <span>a</span> <span>builder.</span>
        </h1>
        <p className="hero-line">
          I&apos;m Charlene, a software developer and technical virtual assistant from the Philippines. Pick the account
          that fits your work: full-stack and AI automation, or CRM, data, admin and WordPress support.
        </p>
        <div className="hero-actions">
          <OpenWalletLink id="dev" className="btn btn-dark">Open dev account</OpenWalletLink>
          <OpenWalletLink id="va" className="btn btn-light">Open VA account</OpenWalletLink>
        </div>
        <div className="hero-links">
          <a href="#contact"><MailIcon />Message me</a>
          <a href={LINKEDIN} {...external}><LinkedInIcon />LinkedIn</a>
          <a href={GITHUB} {...external}><GitHubIcon />GitHub</a>
        </div>
      </div>
      <div className="hero-art">
        <svg className="squiggle" aria-hidden="true" viewBox="0 0 720 740" fill="none">
          <defs>
            <linearGradient id="squiggle" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E98BCF" />
              <stop offset=".3" stopColor="#8B86BE" />
              <stop offset=".5" stopColor="#3F8798" />
              <stop offset=".7" stopColor="#D6BA7F" />
              <stop offset="1" stopColor="#E98BCF" />
            </linearGradient>
          </defs>
          <path
            pathLength="1"
            d="M60 25C250 10 360 110 340 200C320 300 150 380 60 360C-10 340 20 240 160 220C320 200 460 300 440 420C420 540 250 590 150 575C70 560 90 480 170 495C260 515 350 640 690 700"
            stroke="url(#squiggle)"
            strokeWidth="34"
            strokeLinecap="round"
          />
        </svg>
        <div className="coin coin-1" aria-hidden="true"><span>cf</span></div>
        <div className="coin coin-2" aria-hidden="true"><span>₱</span></div>
        <div className="coin coin-3" aria-hidden="true"><span>$</span></div>
        <MemberCard />
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...SKILLS, ...SKILLS].map((skill, i) => <span key={i}>{skill}</span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-row">{items}</div>
      <div className="marquee-row marquee-row-2">{items}</div>
    </div>
  );
}

function Stats() {
  return (
    <section className="wrap stats" aria-label="At a glance">
      {STATS.map((s) => (
        <div key={s.value} className="rv">
          <div className="panel">
            <p className="stat-value">{s.value}</p>
            <p>{s.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

function Holder() {
  return (
    <section id="holder" className="wrap section holder">
      <div className="rv holder-photo">
        <div className="holder-back" aria-hidden="true" />
        <div className="holder-front">
          <Image src="/images/me.webp" alt="Portrait of Charlene Fernandez, smiling in a dark blazer" width={720} height={807} />
          <span className="holder-badge">
            <span><CheckIcon /></span>
            Verified holder
          </span>
        </div>
      </div>
      <div className="rv holder-copy">
        <h2 className="h2">Account holder</h2>
        <p>
          I&apos;m Charlene, a Computer Engineering graduate from Bulacan who likes turning messy workflows into tidy
          systems, whether that&apos;s code, a CRM or a spreadsheet. I&apos;ve worked remotely with
          international teams since 2023. Outside work, I design.
        </p>
        <dl className="facts">
          {FACTS.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Statements() {
  return (
    <section id="statements" className="wrap section section-lg">
      <div className="section-head">
        <div className="rv">
          <h2 className="h2">Statements</h2>
          <p className="lead">Where I&apos;ve worked, newest first. Keep scrolling and they stack up.</p>
        </div>
        {SHOW_CV_BUTTONS && (
          <div className="rv">
            <a className="btn btn-light" href={DEV_CV} download>Request full CV</a>
          </div>
        )}
      </div>
      <ol className="stack">
        {STATEMENTS.map((s, i) => (
          <li key={`${s.company}-${s.period}`} style={{ "--i": i, "--color": s.color } as React.CSSProperties}>
            <article className="statement rv">
              <div className="statement-company">
                <p>{s.company}</p>
                <p>{s.type}</p>
              </div>
              <div className="statement-role">
                <h3>{s.role}</h3>
                <p>{s.text}</p>
              </div>
              <div className="statement-period">
                <p>Statement period</p>
                <p>{s.period}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Verified() {
  return (
    <section id="verified" className="wrap section">
      <h2 className="h2 rv">Verified</h2>
      <ul className="creds">
        {CREDENTIALS.map((c) => (
          <li key={c.title} className="side">
            <SealIcon color={c.color} />
            <div>
              <h3>{c.title}</h3>
              <p>{c.by}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap contact">
      <div className="rv">
        <div className="contact-panel">
          <div className="contact-copy">
            <h2>Send a transfer request</h2>
            <p>Tell me what you need and which account it&apos;s for. I reply within one business day, Philippine time.</p>
            <a href={LINKEDIN} {...external}>LinkedIn profile</a>
          </div>
          <TransferForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© 2026 Charlene Fernandez. Not a real bank, just a reliable one.</span>
        <span className="footer-links">
          <a href="#contact">Contact</a>
          <a href={LINKEDIN} {...external}>LinkedIn</a>
          <a href={GITHUB} {...external}>GitHub</a>
        </span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <WalletProvider>
      <Intro />
      <Reveals />
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <PointerEffects />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Stats />
        <Holder />
        <Accounts />
        <section id="transactions" className="wrap section section-lg">
          <Projects />
          <BonusWallet />
        </section>
        <Statements />
        <Verified />
        <Contact />
      </main>
      <Footer />
    </WalletProvider>
  );
}
