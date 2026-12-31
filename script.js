
const modules = {
  escrow: {
    code: "AE-X / 0001",
    category: "/ PROTECTED TRANSACTIONS",
    title: "Escrow Bot",
    desc: "Create a deal with a clear process for both sides. Support for INR, crypto and TON-based exchanges.",
    command: "/escrow create",
    stat: "↗ DEAL FLOW / INITIATE → LOCK → RELEASE",
    number: "01",
    label: "VALUE LOCKED",
    status: "PROTOCOL READY",
    demo: "deal"
  },

  otp: {
    code: "AC-X / 0002",
    category: "/ ACCOUNT & OTP SERVICES",
    title: "Account & OTP Bot",
    desc: "Explore Telegram account availability and supported app verification services through the official bot. Use only accounts and verification flows you are authorized to access.",
    command: "/start",
    stat: "↗ SERVICE / AVAILABILITY & SUPPORT",
    number: "02",
    label: "SERVICE NODE",
    status: "SERVICE READY",
    demo: "account"
  },

  convert: {
    code: "FX-X / 0003",
    category: "/ CURRENCY INTELLIGENCE",
    title: "Convert Bot",
    desc: "Send an amount and currency in private chat or a group. The bot recognises formats such as INR, grams, TON, ETH, BTC and Stars.",
    command: "2 ETH to BTC",
    stat: "↗ AUTO-DETECT / PRIVATE + GROUP CHAT",
    number: "03",
    label: "LIVE CONVERT",
    status: "CONVERTER READY",
    demo: "convert"
  },

  session: {
    code: "SF-X / 0004",
    category: "/ SESSION OPERATIONS",
    title: "Session Fleet Bot",
    desc: "Session-management utilities including session inspection, chat cleanup and profile tools. Never share session files, auth keys or login codes with anyone you do not fully trust.",
    command: "/start",
    stat: "↗ SESSION TOOLS / CONTROL & CLEANUP",
    number: "04",
    label: "SESSION NODE",
    status: "TOOLS AVAILABLE",
    demo: "session"
  },

  vote: {
    code: "GV-X / 0005",
    category: "/ GIVEAWAY & VOTING",
    title: "Voting Bot",
    desc: "Create giveaway vote posts, manage your giveaways and support transparent winner selection with an automated flow.",
    command: "➕ New Giveaway",
    stat: "↗ CREATE / MANAGE / VERIFY WINNER",
    number: "05",
    label: "GIVEAWAY LIVE",
    status: "GIVEAWAY READY",
    demo: "vote"
  },

  help: {
    code: "HD-X / 0006",
    category: "/ COMMUNITY SUPPORT",
    title: "Help Desk Bot",
    desc: "Raise a support ticket, talk to VLR admins and keep your issue organised from one Telegram support flow.",
    command: "/start",
    stat: "↗ OPEN TICKET / ADMIN SUPPORT",
    number: "06",
    label: "SUPPORT NODE",
    status: "HELP DESK READY",
    demo: "help"
  },

  ads: {
    code: "AD-X / 0007",
    category: "/ CAMPAIGN OPERATIONS",
    title: "Ads Manager Bot",
    desc: "Manage consent-based promotional campaigns using connected accounts, configured posting intervals and destination groups where posting is permitted.",
    command: "/start",
    stat: "↗ CAMPAIGN / SCHEDULE / MONITOR",
    number: "07",
    label: "CAMPAIGN NODE",
    status: "ADS TOOLS READY",
    demo: "ads"
  }
};

const config = window.VLR_CONFIG || {};

const $ = selector => document.querySelector(selector);

let active = "escrow";
let toastTimer;

// TOAST NOTIFICATION

function toast(message) {
  const el = $("#toast");

  el.textContent = message;
  el.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2200);
}

// UPDATE BOT MODULE

function updateModule(key) {
  active = key;

  const m = modules[key];

  $("#module-code").textContent = m.code;
  $("#module-category").textContent = m.category;
  $("#module-title").textContent = m.title;
  $("#module-description").textContent = m.desc;
  $("#command-text").textContent = m.command;
  $("#module-stat").textContent = m.stat;
  $("#visual-number").textContent = m.number;
  $("#visual-label").textContent = m.label;
  $("#module-status").textContent = m.status;

  $("#open-bot").href = config.bots?.[key] || "#";

  $("#demo-widget").innerHTML = widgetFor(m.demo);

  document.querySelectorAll(".bot-tab").forEach(button => {
    const selected = button.dataset.tab === key;

    button.classList.toggle("active", selected);

    button.setAttribute(
      "aria-selected",
      String(selected)
    );
  });

  const visual = $("#module-visual");

  visual.classList.remove("switching");

  void visual.offsetWidth;

  visual.classList.add("switching");
}

// DYNAMIC DEMO WIDGETS

function widgetFor(type) {

  const common = `
    <div class="demo-title">
      MODULE PREVIEW
      <span class="status-pill">LOCAL DEMO</span>
    </div>
  `;

  const widgets = {

    deal: common + `
      <div class="deal-line">
        <span>BUYER</span>
        <b class="ok">READY</b>
      </div>

      <div class="deal-line">
        <span>SELLER</span>
        <b>WAITING</b>
      </div>

      <div class="deal-line">
        <span>FUNDS</span>
        <b>SIMULATED LOCK</b>
      </div>

      <button class="demo-action" data-demo="deal">
        RUN DEAL SIMULATION ↗
      </button>
    `,

    account: common + `
      <div class="deal-line">
        <span>BOT</span>
        <b class="ok">ONLINE LINK</b>
      </div>

      <div class="deal-line">
        <span>REQUEST</span>
        <b>OPEN IN TELEGRAM</b>
      </div>

      <div class="deal-line">
        <span>SAFETY</span>
        <b>NO OTP SHARED HERE</b>
      </div>

      <button class="demo-action" data-demo="account">
        VIEW SERVICE FLOW ↗
      </button>
    `,

    convert: common + `
      <label class="mini-label">
        AMOUNT
        <input
          id="amount"
          type="number"
          min="0"
          step="any"
          value="2"
        >
      </label>

      <label class="mini-label">
        FROM / TO
        <select id="pair">
          <option value="ETH-BTC">ETH → BTC</option>
          <option value="TON-INR">TON → INR</option>
          <option value="USD-INR">USD → INR</option>
          <option value="BTC-ETH">BTC → ETH</option>
        </select>
      </label>

      <div class="convert-result" id="convert-result">
        DEMO RATE · ESTIMATE ONLY
      </div>

      <button class="demo-action" data-demo="convert">
        CALCULATE DEMO ↗
      </button>
    `,

    session: common + `
      <div class="deal-line">
        <span>SESSION FILES</span>
        <b>NOT UPLOADED</b>
      </div>

      <div class="deal-line">
        <span>TOOLS</span>
        <b class="ok">CLEAN / CHECK / PROFILE</b>
      </div>

      <div class="deal-line">
        <span>SECRET DATA</span>
        <b>KEEP PRIVATE</b>
      </div>

      <button class="demo-action" data-demo="session">
        OPEN SESSION BOT ↗
      </button>
    `,

    vote: common + `
      <div class="deal-line">
        <span>GIVEAWAY</span>
        <b class="ok">DEMO READY</b>
      </div>

      <div class="deal-line">
        <span>PARTICIPANTS</span>
        <b id="participants">128</b>
      </div>

      <div class="deal-line">
        <span>WINNER DRAW</span>
        <b>SIMULATED</b>
      </div>

      <button class="demo-action" data-demo="vote">
        RUN SAMPLE DRAW ↗
      </button>
    `,

    help: common + `
      <label class="mini-label">
        TICKET SUBJECT
        <input
          id="ticket-subject"
          maxlength="70"
          placeholder="Describe your issue"
        >
      </label>

      <div class="deal-line">
        <span>DESTINATION</span>
        <b>VLR HELP BOT</b>
      </div>

      <button class="demo-action" data-demo="help">
        PREPARE SUPPORT REQUEST ↗
      </button>
    `,

    ads: common + `
      <label class="mini-label">
        CAMPAIGN NAME
        <input
          id="campaign-name"
          maxlength="40"
          placeholder="Community update"
        >
      </label>

      <label class="mini-label">
        INTERVAL
        <select id="campaign-interval">
          <option>30 minutes</option>
          <option>1 hour</option>
          <option>6 hours</option>
          <option>24 hours</option>
        </select>
      </label>

      <div class="deal-line">
        <span>MODE</span>
        <b>CONSENT-BASED DEMO</b>
      </div>

      <button class="demo-action" data-demo="ads">
        PREVIEW CAMPAIGN ↗
      </button>
    `
  };

  return widgets[type];
}

// TAB CLICK EVENTS

document.querySelectorAll(".bot-tab").forEach(button => {
  button.addEventListener("click", () => {
    updateModule(button.dataset.tab);
  });
});

// COPY COMMAND

$("#copy-command").addEventListener("click", async () => {

  try {

    await navigator.clipboard.writeText(
      $("#command-text").textContent
    );

    toast("Command copied");

  } catch {

    toast("Copy unavailable — select the command text");

  }

});

// MODAL FUNCTIONS

function openModal(title, copy, state) {

  $("#modal-title").textContent = title;
  $("#modal-copy").textContent = copy;
  $("#modal-state").textContent = state;

  $("#modal").classList.add("open");

  $("#modal").setAttribute("aria-hidden", "false");

}

function closeModal() {

  $("#modal").classList.remove("open");

  $("#modal").setAttribute("aria-hidden", "true");

}

$("#modal-close").onclick = closeModal;
$("#modal-ok").onclick = closeModal;

$("#modal").addEventListener("click", event => {

  if (event.target === $("#modal")) {
    closeModal();
  }

});

// DEMO INTERACTIONS

document.addEventListener("click", event => {

  const button = event.target.closest("[data-demo]");

  if (!button) return;

  const type = button.dataset.demo;

  if (type === "deal") {

    openModal(
      "Escrow flow simulated",
      "Demo sequence: deal initiated → terms reviewed → buyer and seller confirmation shown → simulated release. No funds were moved and no transaction was created.",
      "DEMO COMPLETE / NO LIVE TRANSACTION"
    );

  }

  if (type === "account") {

    openModal(
      "Account & OTP service",
      "This preview does not sell accounts, retrieve OTPs or verify identities. Open the official bot to review its permitted service information. Never share another person's verification code.",
      "OPEN OFFICIAL BOT FOR SERVICE DETAILS"
    );

  }

  if (type === "convert") {

    const amount = Number($("#amount").value);
    const pair = $("#pair").value;

    const rates = {
      "ETH-BTC": 0.036,
      "TON-INR": 410,
      "USD-INR": 83,
      "BTC-ETH": 27.7
    };

    if (!Number.isFinite(amount) || amount <= 0) {
      toast("Enter a valid amount");
      return;
    }

    const result = amount * rates[pair];

    $("#convert-result").textContent =
      `DEMO ESTIMATE · ${result.toLocaleString(
        undefined,
        { maximumFractionDigits: 6 }
      )} ${pair.split("-")[1]} · NOT A LIVE RATE`;

    toast("Demo conversion calculated");

  }

  if (type === "session") {

    openModal(
      "Session tools",
      "Session files, auth keys and login codes are sensitive credentials. This website does not accept or store them. Use the official bot only if you understand and trust its handling and security practices.",
      "NO SESSION DATA UPLOADED"
    );

  }

  if (type === "vote") {

    const count = Number($("#participants").textContent);

    $("#participants").textContent = String(count + 1);

    openModal(
      "Sample giveaway draw",
      "A local demo winner was selected to demonstrate the interface. This is not an official giveaway result.",
      "DEMO DRAW ONLY"
    );

  }

  if (type === "help") {

    const subject = $("#ticket-subject").value.trim();

    if (!subject) {
      toast("Add a short ticket subject first");
      return;
    }

    const url = config.bots?.help || "https://t.me/vlrhelpbot";

    window.open(url, "_blank", "noopener");

    toast("VLR Help Bot opened — submit your ticket there");

  }

  if (type === "ads") {

    const name =
      $("#campaign-name").value.trim() || "Community update";

    const interval = $("#campaign-interval").value;

    openModal(
      "Campaign preview",
      `“${name}” is configured for a ${interval} interval in this local demo. Actual scheduling must be configured in the official bot and only in groups where you have permission to post.`,
      "PREVIEW ONLY / NO MESSAGES SENT"
    );

  }

});

// ESCROW SIMULATION

$("#escrow-sim").onclick = () => {

  openModal(
    "Escrow protocol preview",
    "Initiate → review deal terms → confirm both sides → follow the official bot's release flow. This simulation does not hold funds or create a real escrow.",
    "PROTOCOL EXPLAINER / NO LIVE TRANSACTION"
  );

};

// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// MOBILE NAVIGATION

$(".hamb").addEventListener("click", () => {
  $("#nav").classList.toggle("open");
});

$("#nav").querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {
    $("#nav").classList.remove("open");
  });

});

// AUTOMATIC YEAR

$("#year").textContent = new Date().getFullYear();

// INITIAL MODULE

updateModule("escrow");
