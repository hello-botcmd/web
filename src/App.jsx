
import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring
} from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  Zap,
  Globe2,
  Headphones,
  LockKeyhole,
  Radio,
  ChevronDown,
  Instagram,
  Send,
  Sparkles,
  CircleHelp,
  Users,
  Crown,
  ExternalLink
} from "lucide-react";

import Lenis from "lenis";
import "./index.css";

const COMMUNITY_URL = ""; // Add your actual VLR group URL here.

const bots = [
  {
    id: "01",
    name: "VLR Escrow",
    handle: "@vlrescrowbot",
    category: "TRANSACTION PROTOCOL",
    description:
      "Make digital transactions safer with structured escrow deals. Create deals using INR, cryptocurrency and TON, with protected payment workflows.",
    features: [
      "Create and manage escrow deals",
      "INR and crypto transactions",
      "TON payment support",
      "Buyer and seller coordination",
      "Secure deal workflow"
    ],
    accent: "violet",
    icon: ShieldCheck,
    url: "https://t.me/vlrescrowbot",
    status: "TELEGRAM BOT ONLINE",
    action: "OPEN ESCROW"
  },
  {
    id: "02",
    name: "VLR OTP",
    handle: "@vlrotpbot",
    category: "ACCOUNT & OTP SERVICES",
    description:
      "Explore Telegram account availability and supported application verification services through the official bot. Use only accounts and verification flows you are authorized to access.",
    features: [
      "Telegram account availability",
      "Supported app verification services",
      "Account service information",
      "Direct Telegram access",
      "Service availability through the bot"
    ],
    accent: "blue",
    icon: LockKeyhole,
    url: "https://t.me/vlrotpbot",
    status: "OFFICIAL SERVICE LINK",
    action: "EXPLORE SERVICES"
  },
  {
    id: "03",
    name: "VLR Convert",
    handle: "@vlrconvbot",
    category: "CURRENCY INTELLIGENCE",
    description:
      "Convert currencies directly in Telegram. Send an amount and currency in private chats or groups and let the bot identify your conversion request automatically.",
    features: [
      "INR conversions",
      "Crypto conversion",
      "ETH to BTC conversion",
      "TON and Telegram Stars",
      "Automatic message detection",
      "Group and private chat support"
    ],
    accent: "cyan",
    icon: Globe2,
    url: "https://t.me/vlrconvbot",
    status: "OFFICIAL SERVICE LINK",
    action: "OPEN CONVERTER"
  },
  {
    id: "04",
    name: "VLR Session",
    handle: "@vlrsessionbot",
    category: "SESSION MANAGEMENT",
    description:
      "A premium Telegram session management toolkit for accounts you own or are authorized to administer.",
    features: [
      "ZIP session archive support",
      "Raw Telethon and Pyrogram sessions",
      "JSON descriptor support",
      "Session string and key management",
      "Chat cleaning",
      "Account name management",
      "Account age checking",
      "Session health management"
    ],
    accent: "violet",
    icon: Radio,
    url: "https://t.me/vlrsessionbot",
    status: "OFFICIAL SERVICE LINK",
    action: "OPEN SESSION BOT"
  },
  {
    id: "05",
    name: "VLR Vote",
    handle: "@vlrvotebot",
    category: "GIVEAWAY & VOTING",
    description:
      "Create automated giveaway voting posts and manage transparent giveaway participation through Telegram.",
    features: [
      "Create new giveaways",
      "Automated giveaway workflows",
      "Voting post system",
      "Winner selection",
      "My Giveaways management",
      "Transparent participation"
    ],
    accent: "blue",
    icon: Sparkles,
    url: "https://t.me/vlrvotebot",
    status: "OFFICIAL SERVICE LINK",
    action: "OPEN VOTING BOT"
  },
  {
    id: "06",
    name: "VLR Help",
    handle: "@vlrhelpbot",
    category: "COMMUNITY SUPPORT",
    description:
      "A direct support channel for VLR members. Raise a ticket, communicate with administrators and get assistance.",
    features: [
      "Create support tickets",
      "Talk to administrators",
      "Submit issues",
      "Track support requests",
      "Get community assistance"
    ],
    accent: "cyan",
    icon: Headphones,
    url: "https://t.me/vlrhelpbot",
    status: "OFFICIAL SERVICE LINK",
    action: "GET SUPPORT"
  },
  {
    id: "07",
    name: "VLR Ads",
    handle: "@vlradsbot",
    category: "ADVERTISEMENT MANAGEMENT",
    description:
      "Manage advertising through Telegram accounts you own or are authorized to operate, with scheduling and interval controls.",
    features: [
      "Add authorized accounts",
      "Advertising management",
      "Group-based campaigns",
      "Configurable time intervals",
      "Connectivity monitoring",
      "Campaign management"
    ],
    accent: "violet",
    icon: Zap,
    url: "https://t.me/vlradsbot",
    status: "OFFICIAL SERVICE LINK",
    action: "OPEN ADS BOT"
  }
];

const faqs = [
  {
    q: "What is VLR Network?",
    a: "VLR Network is a Telegram-focused digital community bringing together transaction services, account management tools, currency conversion, giveaways, advertising and community support."
  },
  {
    q: "How do I access VLR bots?",
    a: "Explore the bot directory, select the service you need and click its official Telegram button. You will be redirected to the corresponding Telegram bot."
  },
  {
    q: "Do I need to connect a crypto wallet?",
    a: "No. The VLR Network website does not require wallet connection."
  },
  {
    q: "How can I contact an administrator?",
    a: "Open VLR Help to create a support ticket and communicate with the administration team."
  },
  {
    q: "How can I access premium membership?",
    a: "Visit the Premium Membership section and contact VLR support for membership information and availability."
  },
  {
    q: "Are session files and account credentials safe?",
    a: "Only use session management services for accounts you own or have explicit permission to manage. Never share your authentication keys or session credentials with untrusted parties."
  }
];

function Orb({ small = false }) {
  return (
    <div className={`orbital ${small ? "orbital-small" : ""}`}>
      <div className="orbital-glow" />
      <div className="orbital-ring ring-one" />
      <div className="orbital-ring ring-two" />
      <div className="orbital-ring ring-three" />
      <div className="orbital-core">
        <div className="orbital-core-shine" />
        <span>VLR</span>
      </div>
      <div className="orbital-satellite satellite-one" />
      <div className="orbital-satellite satellite-two" />
      <div className="orbital-satellite satellite-three" />
    </div>
  );
}

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="label-line" />
      <span>{children}</span>
    </div>
  );
}

function TelegramButton({ href, children, secondary = false }) {
  return (
    <a
      className={`telegram-button ${secondary ? "secondary-button" : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{children}</span>
      <ArrowUpRight size={17} />
    </a>
  );
}

export default function App() {
  const [activeBot, setActiveBot] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.3
    });

    let frame;

    function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  const currentBot = bots[activeBot];
  const BotIcon = currentBot.icon;

  const closeMenu = () => setMobileMenu(false);

  return (
    <div className="site-shell">

      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
      />

      {/* NAVIGATION */}

      <header className="navigation">
        <a href="#home" className="brand" onClick={closeMenu}>
          <div className="brand-mark">
            <span>V</span>
          </div>
          <div className="brand-copy">
            <strong>VLR</strong>
            <span>NETWORK</span>
          </div>
        </a>

        <nav className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          {[
            ["About", "#about"],
            ["Services", "#services"],
            ["Community", "#community"],
            ["Administration", "#administration"],
            ["Premium", "#premium"]
          ].map(([name, href]) => (
            <a key={name} href={href} onClick={closeMenu}>
              {name}
            </a>
          ))}

          <a className="mobile-join" href="https://t.me/vlrhelpbot">
            CONTACT VLR <ArrowUpRight size={15} />
          </a>
        </nav>

        <div className="nav-right">
          <span className="network-status">
            <i /> NETWORK ACTIVE
          </span>
          <a className="nav-cta" href="https://t.me/vlrhelpbot">
            CONNECT <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      <main>

        {/* HERO */}

        <section className="hero" id="home">
          <div className="hero-atmosphere" />
          <div className="hero-grid" />

          <div className="hero-content">
            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="eyebrow-dot" />
              INDEPENDENT DIGITAL COMMUNITY
              <span className="eyebrow-line" />
              EST. VLR
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              BEYOND
              <br />
              <span className="hero-outline">THE</span>{" "}
              ORDINARY<span className="hero-period">.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9 }}
            >
              A connected Telegram ecosystem.
              <br />
              Built around digital services, community
              and the next generation of online interaction.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <TelegramButton href="https://t.me/vlrhelpbot">
                EXPLORE VLR
              </TelegramButton>
              <a className="text-link" href="#services">
                DISCOVER SERVICES <ArrowRight size={16} />
              </a>
            </motion.div>

            <div className="hero-footnote">
              <span>TELEGRAM-NATIVE ECOSYSTEM</span>
              <span>01 / 07 SERVICES</span>
            </div>
          </div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          >
            <div className="hero-art-light" />
            <Orb />
            <div className="orb-caption caption-top">
              <span>VLR / 001</span>
              <span>NETWORK CORE</span>
            </div>
            <div className="orb-caption caption-bottom">
              <span>CONNECTED BY DESIGN</span>
              <span>◈</span>
            </div>
          </motion.div>

          <div className="hero-bottom">
            <span>01 — THE NETWORK</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* MARQUEE */}

        <div className="marquee">
          <div className="marquee-track">
            {Array.from({ length: 4 }).map((_, i) => (
              <div className="marquee-group" key={i}>
                <span>VLR NETWORK</span>
                <b>✳</b>
                <span>DIGITAL SERVICES</span>
                <b>✳</b>
                <span>COMMUNITY FIRST</span>
                <b>✳</b>
                <span>BUILT FOR CONNECTION</span>
                <b>✳</b>
              </div>
            ))}
          </div>
        </div>

        {/* ABOUT */}

        <section className="about section-pad" id="about">
          <SectionLabel number="01">THE VLR IDENTITY</SectionLabel>

          <div className="about-layout">
            <motion.h2
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              ONE NETWORK.
              <br />
              <span>SEVEN</span>
              <br />
              POSSIBILITIES.
            </motion.h2>

            <div className="about-right">
              <p className="about-lead">
                VLR is more than a collection of Telegram bots.
                It is a connected ecosystem of digital services
                designed to bring utility, accessibility and
                community together.
              </p>

              <p className="about-small">
                From escrow workflows and currency conversion
                to session management, giveaways and community
                support — every service has its own place
                within the VLR network.
              </p>

              <a href="#services" className="underlined-link">
                EXPLORE THE ECOSYSTEM <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="about-divider" />

          <div className="about-facts">
            <div>
              <span className="fact-number">07</span>
              <span className="fact-label">TELEGRAM SERVICES</span>
            </div>
            <div>
              <span className="fact-number">01</span>
              <span className="fact-label">CONNECTED ECOSYSTEM</span>
            </div>
            <div>
              <span className="fact-number">24/7</span>
              <span className="fact-label">DIGITAL ACCESS</span>
            </div>
          </div>
        </section>

        {/* BOT SERVICES */}

        <section className="services section-pad" id="services">
          <SectionLabel number="02">THE VLR ECOSYSTEM</SectionLabel>

          <div className="section-heading">
            <h2>
              PURPOSE BUILT.
              <br />
              <span>CONNECTED.</span>
            </h2>
            <p>
              Seven specialised services.
              One connected network.
            </p>
          </div>

          <div className="bot-interface">
            <div className="bot-selector">
              <div className="selector-heading">
                <span>SERVICE DIRECTORY</span>
                <span>07 MODULES</span>
              </div>

              {bots.map((bot, index) => {
                const Icon = bot.icon;
                return (
                  <button
                    key={bot.id}
                    className={`bot-option ${
                      activeBot === index ? "bot-active" : ""
                    }`}
                    onClick={() => setActiveBot(index)}
                  >
                    <span className="bot-index">{bot.id}</span>
                    <Icon size={20} strokeWidth={1.5} />
                    <span className="bot-option-name">{bot.name}</span>
                    <ArrowUpRight size={16} className="bot-arrow" />
                  </button>
                );
              })}

              <div className="selector-footer">
                <span>VLR / SYSTEM DIRECTORY</span>
                <span>2027</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                className={`bot-detail bot-${currentBot.accent}`}
                key={currentBot.id}
                initial={{ opacity: 0, x: 25, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -15, filter: "blur(5px)" }}
                transition={{ duration: 0.45 }}
              >
                <div className="bot-detail-top">
                  <span>ACTIVE SERVICE / {currentBot.id}</span>
                  <span className="bot-online">
                    <i /> {currentBot.status}
                  </span>
                </div>

                <div className="bot-artwork">
                  <div className="bot-art-glow" />
                  <div className="bot-art-ring art-ring-one" />
                  <div className="bot-art-ring art-ring-two" />
                  <div className="bot-art-ring art-ring-three" />

                  <div className="bot-art-core">
                    <BotIcon size={56} strokeWidth={1.15} />
                  </div>

                  <span className="bot-art-index">
                    VLR / {currentBot.id}
                  </span>
                </div>

                <div className="bot-description">
                  <span className="bot-category">
                    {currentBot.category}
                  </span>

                  <h3>{currentBot.name}</h3>
                  <span className="bot-handle">
                    {currentBot.handle}
                  </span>

                  <p>{currentBot.description}</p>

                  <div className="feature-heading">
                    SERVICE CAPABILITIES
                  </div>

                  <div className="feature-list">
                    {currentBot.features.map((feature) => (
                      <div className="feature-item" key={feature}>
                        <span>✳</span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <a
                    className="bot-open-button"
                    href={currentBot.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {currentBot.action}
                    <ArrowUpRight size={19} />
                  </a>
                </div>

                <div className="bot-detail-bottom">
                  <span>OFFICIAL TELEGRAM DESTINATION</span>
                  <span>VLR NETWORK ©</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="service-note">
            <span>✳</span>
            Select any service to explore its functions and
            access its official Telegram bot.
          </div>
        </section>

        {/* COMMUNITY */}

        <section className="community section-pad" id="community">
          <SectionLabel number="03">THE COMMUNITY</SectionLabel>

          <div className="community-layout">
            <div>
              <h2>
                MORE THAN
                <br />
                <span>A PLATFORM.</span>
                <br />
                A COMMUNITY.
              </h2>

              <p>
                The VLR community brings members, operators
                and digital enthusiasts into one connected
                environment.
              </p>

              <TelegramButton
                href={COMMUNITY_URL || "https://t.me/vlrhelpbot"}
              >
                {COMMUNITY_URL ? "JOIN VLR COMMUNITY" : "CONTACT VLR"}
              </TelegramButton>
              {!COMMUNITY_URL && (
                <span className="config-note">
                  Official group URL can be configured here.
                </span>
              )}
            </div>

            <div className="community-visual">
              <div className="community-visual-glow" />
              <Orb small />
              <div className="community-visual-caption">
                <span>VLR COMMUNITY</span>
                <span>CONNECTED / 001</span>
              </div>
            </div>
          </div>

          <div className="community-bottom">
            <div>
              <Users size={21} />
              <span>MEMBERS</span>
              <strong>THE VLR NETWORK</strong>
            </div>
            <div>
              <ShieldCheck size={21} />
              <span>COMMUNITY SUPPORT</span>
              <strong>VLR HELP</strong>
            </div>
            <div>
              <Radio size={21} />
              <span>ACCESS</span>
              <strong>TELEGRAM</strong>
            </div>
          </div>
        </section>

        {/* ADMINISTRATION */}

        <section
          className="administration section-pad"
          id="administration"
        >
          <SectionLabel number="04">PEOPLE BEHIND VLR</SectionLabel>

          <div className="admin-layout">
            <div>
              <h2>
                THE PEOPLE
                <br />
                <span>BEHIND THE</span>
                <br />
                NETWORK.
              </h2>

              <p>
                Every community needs people who maintain,
                guide and support it. Connect with VLR
                administration through the official support
                channel.
              </p>

              <TelegramButton href="https://t.me/vlrhelpbot">
                CONTACT ADMINISTRATION
              </TelegramButton>
            </div>

            <div className="admin-panel">
              <div className="admin-panel-head">
                <span>VLR / ADMINISTRATION</span>
                <span>OFFICIAL CHANNEL</span>
              </div>

              <div className="admin-emblem">
                <div className="admin-emblem-glow" />
                <div className="admin-emblem-ring" />
                <ShieldCheck size={49} strokeWidth={1.2} />
              </div>

              <h3>VLR ADMINISTRATION</h3>
              <p>
                Official community support and administration
                access.
              </p>

              <div className="admin-info">
                <span>SUPPORT CHANNEL</span>
                <strong>@vlrhelpbot</strong>
              </div>

              <a
                href="https://t.me/vlrhelpbot"
                target="_blank"
                rel="noopener noreferrer"
              >
                CONNECT WITH ADMIN <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <p className="admin-disclaimer">
            Individual administrator identities and official
            roles should only be published after verification.
          </p>
        </section>

        {/* ANNOUNCEMENTS */}

        <section className="announcements section-pad" id="announcements">
          <SectionLabel number="05">NETWORK UPDATES</SectionLabel>

          <div className="announcement-layout">
            <h2>
              THE LATEST
              <br />
              <span>FROM VLR.</span>
            </h2>

            <div className="announcement-content">
              <div className="announcement-row">
                <span className="announcement-tag">01 / SERVICES</span>
                <div>
                  <h3>Explore the VLR service ecosystem</h3>
                  <p>
                    Discover the complete collection of official
                    VLR Telegram services.
                  </p>
                </div>
                <a href="#services" aria-label="Explore services">
                  <ArrowUpRight />
                </a>
              </div>

              <div className="announcement-row">
                <span className="announcement-tag">02 / SUPPORT</span>
                <div>
                  <h3>Need assistance?</h3>
                  <p>
                    Contact the support team directly through
                    the VLR Help bot.
                  </p>
                </div>
                <a
                  href="https://t.me/vlrhelpbot"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact support"
                >
                  <ArrowUpRight />
                </a>
              </div>

              <div className="announcement-row">
                <span className="announcement-tag">03 / COMMUNITY</span>
                <div>
                  <h3>Stay connected with VLR</h3>
                  <p>
                    Follow official VLR channels for verified
                    announcements and updates.
                  </p>
                </div>
                <a
                  href="https://t.me/vlrhelpbot"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with VLR"
                >
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PREMIUM */}

        <section className="premium section-pad" id="premium">
          <div className="premium-background" />

          <SectionLabel number="06">VLR PREMIUM</SectionLabel>

          <div className="premium-layout">
            <div>
              <span className="premium-eyebrow">
                <Crown size={16} /> EXCLUSIVE COMMUNITY ACCESS
              </span>

              <h2>
                STEP INTO
                <br />
                <span>VLR PREMIUM.</span>
              </h2>

              <p>
                An exclusive membership space within the VLR
                ecosystem. Discover premium community access
                and membership opportunities.
              </p>

              <TelegramButton href="https://t.me/vlrhelpbot">
                ENQUIRE ABOUT MEMBERSHIP
              </TelegramButton>
            </div>

            <div className="premium-emblem">
              <div className="premium-ring premium-ring-one" />
              <div className="premium-ring premium-ring-two" />
              <div className="premium-ring premium-ring-three" />
              <div className="premium-center">
                <Crown size={43} strokeWidth={1.1} />
                <span>VLR</span>
                <small>PREMIUM</small>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section className="faq section-pad" id="faq">
          <SectionLabel number="07">FREQUENTLY ASKED</SectionLabel>

          <div className="faq-layout">
            <h2>
              QUESTIONS
              <br />
              <span>ANSWERED.</span>
            </h2>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  className={`faq-item ${
                    openFaq === index ? "faq-open" : ""
                  }`}
                  key={faq.q}
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={19} />
                  </button>

                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        className="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section className="contact section-pad" id="contact">
          <div className="contact-glow" />
          <SectionLabel number="08">GET IN TOUCH</SectionLabel>

          <div className="contact-content">
            <span className="contact-eyebrow">
              YOUR CONNECTION STARTS HERE
            </span>

            <h2>
              LET'S
              <br />
              <span>CONNECT.</span>
            </h2>

            <p>
              Questions, assistance or community enquiries?
              The VLR support team is one message away.
            </p>

            <TelegramButton href="https://t.me/vlrhelpbot">
              TALK TO VLR SUPPORT
            </TelegramButton>
          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="brand footer-brand">
            <div className="brand-mark">
              <span>V</span>
            </div>
            <div className="brand-copy">
              <strong>VLR</strong>
              <span>NETWORK</span>
            </div>
          </a>

          <p>
            A connected ecosystem.
            <br />
            One network. VLR.
          </p>

          <div className="footer-links">
            <a href="#about">ABOUT</a>
            <a href="#services">SERVICES</a>
            <a href="#administration">ADMINISTRATION</a>
            <a href="#premium">PREMIUM</a>
            <a href="#faq">FAQ</a>
          </div>

          <a
            className="footer-support"
            href="https://t.me/vlrhelpbot"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={17} /> TELEGRAM SUPPORT
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2027 VLR NETWORK. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED FOR THE VLR ECOSYSTEM.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

    </div>
  );
}
