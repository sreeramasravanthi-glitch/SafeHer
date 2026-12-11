// Fully offline safety library: education, helplines and journal content.
// Everything here ships inside the app bundle — no network needed, ever.

export type ArticleSection = { heading: string; points: string[] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  readMins: number;
  intro: string;
  sections: ArticleSection[];
};

export const CATEGORIES = ["All", "Everyday Safety", "Digital Safety", "Rights & Help"] as const;

export const ARTICLES: Article[] = [
  {
    slug: "basic-safety-precautions",
    title: "Basic Safety Precautions",
    category: "Everyday Safety",
    readMins: 4,
    intro:
      "Small habits that quietly raise your safety every single day — none of them limit your freedom.",
    sections: [
      {
        heading: "Trust your instincts first",
        points: [
          "If a place, person or plan feels wrong, leave. You never owe anyone an explanation for protecting yourself.",
          "Your body often notices danger before your mind names it — a racing heart or a bad gut feeling is real data.",
          "It is always okay to change plans, turn back, or ask for help early.",
        ],
      },
      {
        heading: "Move smart in public",
        points: [
          "Keep to well-lit, busier routes even if they take a few minutes longer.",
          "Walk facing traffic so vehicles cannot pull up behind you unnoticed.",
          "Keep one ear free of earphones so you can hear footsteps and engines.",
          "Hold your bag on the side away from the road and keep zips closed.",
        ],
      },
      {
        heading: "Let people know where you are",
        points: [
          "Share your travel plan with one trusted person — route plus expected arrival time.",
          "Use the Check-in Timer in SafeHer so an alert sends automatically if you stop responding.",
          "Share live ride details when taking a cab and sit behind the driver, not beside.",
        ],
      },
      {
        heading: "Keep your phone ready to help",
        points: [
          "Charge before you leave and carry a small power bank when you can.",
          "Keep SafeHer's SOS within reach and trusted contacts saved and up to date.",
          "Memorise at least two emergency numbers (like 112) in case your phone dies or is taken.",
        ],
      },
    ],
  },
  {
    slug: "recognising-uncomfortable-situations",
    title: "Recognising Uncomfortable Situations",
    category: "Everyday Safety",
    readMins: 5,
    intro:
      "Danger rarely starts with violence — it starts with a feeling. Learn the early red flags so you can act while it's still easy to leave.",
    sections: [
      {
        heading: "Red flags in a person's behaviour",
        points: [
          "Ignoring or joking away your 'no' — anyone who does not respect a small boundary will not respect a big one.",
          "Blocking your exit or standing too close after you've moved away.",
          "Trying to isolate you: 'come this quieter way', 'let's wait inside while others leave'.",
          "Pressuring you to drink, hurry, or keep a secret.",
          "Excessive gifts or intensity from someone who is practically a stranger (love-bombing).",
        ],
      },
      {
        heading: "Red flags in a place or situation",
        points: [
          "A planned route suddenly changes — a new 'shortcut', a locked gate, an empty coach.",
          "Someone keeps reappearing near you across different places.",
          "A vehicle slows down or follows you for more than a couple of turns.",
          "People around you seem unusually tense, silent, or are watching instead of moving.",
        ],
      },
      {
        heading: "How to respond early and safely",
        points: [
          "Be loud and clear: a firm 'NO' or 'LEAVE ME ALONE' attracts attention and stops most approaches.",
          "Move toward people, light and cameras — never toward isolation to 'avoid a scene'.",
          "Call or pretend to call someone: 'I'm at the gate, come out' signals you are expected.",
          "Use SafeHer's Fake Call to excuse yourself from a conversation, then leave.",
          "If someone is following you, enter a shop, bank or hospital and ask staff for help.",
        ],
      },
    ],
  },
  {
    slug: "finding-appropriate-help",
    title: "Finding Appropriate Help",
    category: "Rights & Help",
    readMins: 4,
    intro:
      "Knowing exactly who to turn to removes hesitation in the moment. Help is closer than you think — and asking is a skill.",
    sections: [
      {
        heading: "The fastest official help",
        points: [
          "Call 112 — the single national emergency number for police, ambulance and fire (India).",
          "Call 1091 — the 24x7 women's distress helpline, staffed for exactly these situations.",
          "Shout a specific instruction to one person: 'You in the blue shirt — help me!' People act when addressed directly.",
        ],
      },
      {
        heading: "Places and people who help",
        points: [
          "Police stations, hospitals, pharmacies, banks and railway/transport staff are safe anchors — walk in, you don't need an appointment.",
          "Ask specifically for a woman police officer or the 'women help desk' at any station.",
          "In buses and trains, move toward the conductor, driver or the women's compartment.",
          "Any shopkeeper can call 112 for you; most will if you clearly say 'I need help, please call the police'.",
        ],
      },
      {
        heading: "At the police station — know your rights",
        points: [
          "You can file an FIR at ANY police station, not just where the incident happened (Zero FIR). Refusing is misconduct.",
          "You may have a friend, family member or lawyer with you while your statement is recorded.",
          "For workplace sexual harassment, your employer must have an Internal Committee — ask for it in writing.",
          "Free legal aid is your right through NALSA — helpline 15100.",
        ],
      },
    ],
  },
  {
    slug: "online-harassment-awareness",
    title: "Online Harassment Awareness",
    category: "Digital Safety",
    readMins: 5,
    intro:
      "From creeper DMs to blackmail, online harassment is never your fault — and it is very actionable when you know the moves.",
    sections: [
      {
        heading: "First response to any harasser",
        points: [
          "Don't argue and don't explain — engage once at most, then block.",
          "Screenshot everything with usernames and dates visible before you block: this is your evidence.",
          "Report and block inside the app first (Instagram, WhatsApp etc. all have one-tap report), then tell a trusted person.",
          "Never blame yourself. Harassment says everything about the harasser and nothing about you.",
        ],
      },
      {
        heading: "If someone threatens to leak your photos",
        points: [
          "Do not pay, do not negotiate, and do not send 'one more'. Payment always escalates the demands.",
          "Save the threats, then report: in India use cybercrime.gov.in or call 1930 (cyber fraud helpline).",
          "Blackmail with private images is a serious crime — reporting it protects you, not them.",
          "Tell one person you trust today. Isolation is the blackmailer's biggest weapon.",
        ],
      },
      {
        heading: "Reducing future attacks",
        points: [
          "Lock down who can DM, comment and tag you (see the Privacy Settings guide).",
          "Never share live location in public posts or stories.",
          "Use a separate email for dating/public apps so your real identity is harder to find.",
        ],
      },
    ],
  },
  {
    slug: "privacy-settings",
    title: "Privacy Settings That Matter",
    category: "Digital Safety",
    readMins: 6,
    intro:
      "A 15-minute privacy audit of your phone and top apps blocks most stalking before it starts.",
    sections: [
      {
        heading: "Your phone (do this once, today)",
        points: [
          "Use a 6-digit or alphanumeric screen lock, not a pattern or birthdate PIN.",
          "Turn OFF message previews on the lock screen so no one who grabs your phone reads your chats.",
          "Review app permissions: only Maps/camera-type apps need location — revoke it from games and social apps.",
          "Enable Find My Device / Find My iPhone and add a recovery contact.",
          "Add a SIM PIN so a stolen phone can't be reset with your number.",
        ],
      },
      {
        heading: "Social media",
        points: [
          "Make personal accounts private; keep a public one with no location tags if needed for work.",
          "Remove precise location from posts and stories; never post a routine ('every day at 7pm…').",
          "Check who can see your followers, DMs and past tagged photos, and prune strangers.",
          "Turn off 'suggest account to others' if you don't want to be searchable by phone/email.",
        ],
      },
      {
        heading: "Location sharing services",
        points: [
          "Audit Google/Apple Maps location sharing: remove anyone you no longer fully trust.",
          "Remember: wearables, food apps and some keyboards also collect location — check them too.",
        ],
      },
    ],
  },
  {
    slug: "password-safety",
    title: "Password Safety",
    category: "Digital Safety",
    readMins: 4,
    intro:
      "Your accounts hold your photos, messages and money. These five habits make you dramatically harder to hack.",
    sections: [
      {
        heading: "Build stronger passwords",
        points: [
          "Length beats complexity: four random words (purple-tiger-rain-plate) is stronger than 'P@ssw0rd!'.",
          "Never reuse a password — one breach then unlocks everything else you own.",
          "Never use birthdays, phone numbers, or your name.",
        ],
      },
      {
        heading: "Add a second lock",
        points: [
          "Turn on two-factor authentication (2FA) for email, banking and social apps — it stops most takeovers even with a stolen password.",
          "Use an authenticator app where possible; SMS 2FA is good but weaker.",
          "Never share an OTP with anyone — banks and companies NEVER ask for it. Not even 'support'.",
        ],
      },
      {
        heading: "Keep it manageable",
        points: [
          "Use a password manager (built into iOS/Android or your browser) — you remember one strong master password.",
          "Check haveibeenpwned.com to see if your email appears in a breach, then change that password everywhere it was reused.",
          "Log out of devices you no longer use from account settings.",
        ],
      },
    ],
  },
  {
    slug: "your-legal-rights",
    title: "Know Your Rights",
    category: "Rights & Help",
    readMins: 5,
    intro:
      "The law is on your side — but only if you know what it says. A quick, practical map of a woman's rights (India).",
    sections: [
      {
        heading: "Reporting a crime",
        points: [
          "Zero FIR: file at any police station, anywhere in India, regardless of jurisdiction.",
          "A woman's statement in serious offences should be recorded by a woman police officer, at her home if she prefers.",
          "You have the right to free legal aid (NALSA helpline 15100) and to be informed of case progress.",
        ],
      },
      {
        heading: "Crimes you can report today",
        points: [
          "Stalking (physical or online), voyeurism and sharing private images are punishable crimes — evidence like screenshots helps.",
          "Sexual harassment at work is covered by the POSH Act — every workplace with 10+ employees must have an Internal Committee.",
          "Obscene messages, calls or texts are offences — report with call records or screenshots.",
          "Dowry demands, domestic violence and marital cruelty are criminal offences with dedicated protection officers.",
        ],
      },
      {
        heading: "During any police interaction",
        points: [
          "A woman cannot be arrested after sunset and before sunrise except in exceptional, magistrate-approved circumstances.",
          "You must be informed of the grounds of arrest and produced before a magistrate within 24 hours.",
          "You can request a medical examination by a registered medical practitioner after any assault — this preserves evidence.",
        ],
      },
    ],
  },
  {
    slug: "safe-travel-and-commuting",
    title: "Safe Travel & Commuting",
    category: "Everyday Safety",
    readMins: 4,
    intro:
      "Most of our exposure to risk happens in transit. These routines make every journey measurably safer.",
    sections: [
      {
        heading: "Cabs and rideshares",
        points: [
          "Share trip details live with a trusted contact — every major app has a 'share ride' button.",
          "Sit behind the driver; keep the window slightly open and doors locked from inside.",
          "Match the car number plate and driver photo before entering; trust the app's SOS too.",
          "If something feels off, ask to stop at a public, busy place — even mid-ride.",
        ],
      },
      {
        heading: "Public transport",
        points: [
          "Use women's compartments/coaches where available and sit near the conductor or exit.",
          "Wait in lit, staffed areas rather than empty platform ends.",
          "Keep your bag in front of you and valuables in inside pockets in crowds.",
        ],
      },
      {
        heading: "Walking and waiting",
        points: [
          "Keep SafeHer's SOS double-press ready before starting a lonely stretch.",
          "Text your expected arrival time to someone and start a Check-in Timer for the trip.",
          "If you suspect you're being followed, cross the road twice; if they cross too, walk into a shop and call 112.",
        ],
      },
    ],
  },
];

export type Helpline = { name: string; number: string; desc: string };

export const HELPLINES_INDIA: Helpline[] = [
  { name: "National Emergency", number: "112", desc: "Police, ambulance & fire — one number for all emergencies" },
  { name: "Women Helpline (distress)", number: "1091", desc: "24x7 helpline for women in distress — rescue & support" },
  { name: "Women Helpline (info)", number: "181", desc: "Guidance, workplace harassment (POSH) & scheme info" },
  { name: "Police Control Room", number: "100", desc: "Direct line to your nearest police control room" },
  { name: "Ambulance", number: "108", desc: "Free emergency ambulance response" },
  { name: "Cyber Fraud Helpline", number: "1930", desc: "Report online fraud, blackmail & harassment" },
  { name: "Childline", number: "1098", desc: "Emergency helpline for children in need of care" },
  { name: "Free Legal Aid (NALSA)", number: "15100", desc: "Free legal advice and representation" },
  { name: "Tele-MANAS (mental health)", number: "14416", desc: "24x7 counselling support when things feel heavy" },
];

export const HELPLINES_ABROAD: { country: string; number: string }[] = [
  { country: "European Union", number: "112" },
  { country: "United States", number: "911" },
  { country: "United Kingdom", number: "999" },
  { country: "Australia", number: "000" },
  { country: "Canada", number: "911" },
];

export const FIND_HELP_OFFLINE_TIPS: string[] = [
  "Look for lit, official places: police stations, hospitals, banks, petrol pumps, railway booths — staff there are used to helping.",
  "Approach a person directly and ask for one specific thing: 'Please call 112 for me.'",
  "Fire alarms in a public building are a legitimate attention-getter when no one else will help.",
  "Head for crowds — markets, temples, metro stations — before trying to explain your situation.",
];

export const JOURNAL = {
  title: "The SafeHer Journal",
  tagline: "Personal safety education, printed on recycled paper.",
  description:
    "We are launching a compact, reusable-style journal made from recycled paper that educates women and girls about personal safety, digital safety, emergency support and their rights. Pocket-sized, planet-friendly, and designed to be shared — one journal travels through hands, classrooms and hostel rooms.",
  modules: [
    { title: "Personal Safety", desc: "Precautions, red flags and safe commuting", icon: "walk" },
    { title: "Digital Safety", desc: "Harassment response, privacy audits, passwords", icon: "phone-portrait" },
    { title: "Emergency Support", desc: "Helpline maps and step-by-step SOS guides", icon: "medkit" },
    { title: "Know Your Rights", desc: "FIRs, POSH, free legal aid — in plain words", icon: "scale" },
  ],
};
