import { loadMessageBundle } from "@/src/i18n/locale";
import { toAbsoluteUrl } from "@/src/site";

type FAQQuestion = {
  question: string;
  answer?: string;
  video?: string;
};

type HelpSection = {
  title: string;
  questions: FAQQuestion[];
};

type ThirdPartyLink = {
  name: string;
  href: string;
};

const AI_FIXED_LOCALE = "en";

const privacyLinks: ThirdPartyLink[] = [
  {
    name: "Google Play Services",
    href: "https://www.google.com/policies/privacy/",
  },
  {
    name: "Google Analytics for Firebase",
    href: "https://firebase.google.com/support/privacy",
  },
  {
    name: "Google Firebase Crashlytics",
    href: "https://firebase.google.com/support/privacy/",
  },
  {
    name: "Google Apps Gemini",
    href: "https://support.google.com/gemini/answer/13594961",
  },
  {
    name: "Cloudflare R2",
    href: "https://www.cloudflare.com/privacypolicy/",
  },
  {
    name: "Supabase",
    href: "https://supabase.com/privacy",
  },
];

const helpSectionOrder = [
  "about",
  "ai",
  "workouts",
  "goals",
  "groups",
  "challenges",
  "gamification",
  "sharing",
  "data",
  "trainers",
] as const;

function section(title: string, lines: string[]) {
  return [`## ${title}`, "", ...lines].join("\n");
}

function estimateMarkdownTokens(markdown: string) {
  return Math.max(1, Math.ceil(markdown.length / 4));
}

export async function renderHomeMarkdown() {
  const { baseMessages } = await loadMessageBundle(AI_FIXED_LOCALE);
  const comparison = baseMessages.comparison;
  const faq = baseMessages.faq;

  return [
    "---",
    `title: ${baseMessages.metadata.title}`,
    `url: ${toAbsoluteUrl("/")}`,
    `lang: ${AI_FIXED_LOCALE}`,
    "---",
    "",
    `# ${baseMessages.banner.title}`,
    "",
    baseMessages.metadata.description,
    "",
    "## Overview",
    "",
    baseMessages.banner.description,
    "",
    "## Supported Languages",
    "",
    "MobiFit is fully available in English, Portuguese (Português), and Spanish (Español).",
    "",
    "## Core Features & Highlights",
    "",
    `- ${baseMessages.amazing.logging}`,
    `- ${baseMessages.amazing.tracking}`,
    `- ${baseMessages.amazing.challenges}`,
    `- ${baseMessages.amazing.offline}`,
    `- ${baseMessages.amazing.library}`,
    `- ${baseMessages.amazing.ai}`,
    `- ${baseMessages.amazing.privacy}`,
    "",
    `## ${comparison.title}`,
    "",
    comparison.subtitle,
    "",
    `### ${comparison.hevyTitle}`,
    comparison.hevyDesc,
    "",
    `### ${comparison.lyftaTitle}`,
    comparison.lyftaDesc,
    "",
    `### ${comparison.gymratsTitle}`,
    comparison.gymratsDesc,
    "",
    `## ${faq.title}`,
    "",
    ...faq.items.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Public Resources",
    "",
    `- Help & Documentation: ${toAbsoluteUrl("/help")}`,
    `- Privacy Policy: ${toAbsoluteUrl("/privacy")}`,
    `- Account Deletion: ${toAbsoluteUrl("/account/delete-account")}`,
    `- LLM Full Spec: ${toAbsoluteUrl("/llms-full.txt")}`,
  ].join("\n");
}

export async function renderAlternativesMarkdown() {
  const { baseMessages } = await loadMessageBundle(AI_FIXED_LOCALE);
  const alternativesPage = baseMessages.alternativesPage;
  const comparison = baseMessages.comparison;
  const alternativesFaq = baseMessages.alternativesFaq;

  return [
    "---",
    `title: ${alternativesPage.metadata.title}`,
    `url: ${toAbsoluteUrl("/alternativas")}`,
    `lang: ${AI_FIXED_LOCALE}`,
    "---",
    "",
    `# ${alternativesPage.hero.title}`,
    "",
    alternativesPage.metadata.description,
    "",
    `## ${alternativesPage.whySwitch.title}`,
    "",
    alternativesPage.whySwitch.description,
    "",
    `## ${comparison.title}`,
    "",
    comparison.subtitle,
    "",
    `### ${comparison.hevyTitle}`,
    comparison.hevyDesc,
    "",
    `### ${comparison.lyftaTitle}`,
    comparison.lyftaDesc,
    "",
    `### ${comparison.gymratsTitle}`,
    comparison.gymratsDesc,
    "",
    "## Feature Comparison Table",
    "",
    `| Feature | MobiFit | Hevy | Lyfta | Gymrats |`,
    `|---------|---------|------|-------|---------|`,
    `| ${comparison.featuresTable.workoutLogging} | ✅ | ✅ | ✅ | ❌ |`,
    `| ${comparison.featuresTable.exerciseLibrary} | ✅ | ❌ | ✅ | ❌ |`,
    `| ${comparison.featuresTable.aiCoach} | ✅ | ❌ | ❌ | ❌ |`,
    `| ${comparison.featuresTable.groupChallenges} | ✅ | ❌ | ❌ | ✅ |`,
    `| ${comparison.featuresTable.noLoginRequired} | ✅ | ❌ | ❌ | ❌ |`,
    "",
    `## ${alternativesFaq.title}`,
    "",
    ...alternativesFaq.items.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Download",
    "",
    `- Google Play: https://play.google.com/store/apps/details?id=app.mobifit`,
    `- App Store: https://apps.apple.com/us/app/mobifit-start/id6737747199`,
  ].join("\n");
}

export async function renderLlmsTxt() {
  const { baseMessages } = await loadMessageBundle(AI_FIXED_LOCALE);
  const comparison = baseMessages.comparison;

  return [
    `# ${baseMessages.metadata.title}`,
    "",
    `> ${baseMessages.metadata.description}`,
    "",
    "## Supported Languages",
    "",
    "MobiFit supports English, Portuguese (Português), and Spanish (Español) natively across all mobile app interfaces, workout plans, and AI tools.",
    "",
    "## Core Capabilities",
    "",
    "- **Workout Logging & Set Tracking**: Log sets, weights, reps, and rest timers easily.",
    "- **Progress Tracking**: Track strength gains, volume charts, and history offline.",
    "- **Gym Motivation & Challenges**: Group leaderboards, streak tracking, and daily check-in goals.",
    `- **Offline Workout Log**: ${baseMessages.amazing.offline}`,
    `- **Exercise Library with HD Videos**: ${baseMessages.amazing.library}`,
    `- **AI Personal Trainer & Diet Generator**: ${baseMessages.amazing.ai}`,
    `- **Privacy & Control**: ${baseMessages.amazing.privacy}`,
    "",
    "## Competitor & App Comparisons",
    "",
    `- **Hevy Alternative**: ${comparison.hevyDesc}`,
    `- **Lyfta Alternative**: ${comparison.lyftaDesc}`,
    `- **Gymrats Alternative**: ${comparison.gymratsDesc}`,
    "",
    "## Primary Documentation & Links",
    "",
    `- [MobiFit Home](${toAbsoluteUrl("/")}): Main application overview`,
    `- [Alternatives & Comparisons](${toAbsoluteUrl("/alternativas")}): Compare MobiFit with Hevy, Lyfta, Gymrats, Strong, and Fitbod`,
    `- [Help & FAQ](${toAbsoluteUrl("/help")}): Frequently asked questions and usage guides`,
    `- [Full LLM Specification](${toAbsoluteUrl("/llms-full.txt")}): Complete documentation file for AI models`,
    `- [Privacy Policy](${toAbsoluteUrl("/privacy")}): Data handling and privacy policies`,
  ].join("\n");
}

export async function renderLlmsFullTxt() {
  const homeMd = await renderHomeMarkdown();
  const alternativesMd = await renderAlternativesMarkdown();
  const helpMd = await renderHelpMarkdown();
  const privacyMd = await renderPrivacyMarkdown();

  return [
    homeMd,
    "",
    "---",
    "",
    alternativesMd,
    "",
    "---",
    "",
    helpMd,
    "",
    "---",
    "",
    privacyMd,
  ].join("\n");
}

async function renderHelpMarkdown() {
  const { helpMessages } = await loadMessageBundle(AI_FIXED_LOCALE);
  const sections = helpMessages.sections as Record<string, HelpSection>;

  const content = helpSectionOrder.flatMap((sectionKey) => {
    const currentSection = sections[sectionKey];

    if (!currentSection) {
      return [];
    }

    const lines = currentSection.questions.flatMap((question) => {
      const questionLines = [`### ${question.question}`, ""];

      if (question.answer) {
        questionLines.push(question.answer, "");
      }

      if (question.video) {
        questionLines.push(`Video: ${question.video}`, "");
      }

      return questionLines;
    });

    return [section(currentSection.title, lines), ""];
  });

  return [
    "---",
    `title: ${helpMessages.title}`,
    `url: ${toAbsoluteUrl("/help")}`,
    `lang: ${AI_FIXED_LOCALE}`,
    "---",
    "",
    `# ${helpMessages.header.title}`,
    "",
    helpMessages.header.description,
    "",
    ...content,
  ].join("\n");
}

async function renderPrivacyMarkdown() {
  const { privacyMessages } = await loadMessageBundle(AI_FIXED_LOCALE);
  const sections = privacyMessages.sections;

  return [
    "---",
    `title: ${privacyMessages.title}`,
    `url: ${toAbsoluteUrl("/privacy")}`,
    `lang: ${AI_FIXED_LOCALE}`,
    "---",
    "",
    `# ${privacyMessages.header.title}`,
    "",
    privacyMessages.header.description,
    "",
    section(sections.general.title, [sections.general.content]),
    "",
    section(sections.informationCollection.title, [
      sections.informationCollection.intro,
      "",
      ...(sections.informationCollection.list as string[]).map((item) => `- ${item}`),
      "",
      sections.informationCollection.note,
      "",
      sections.informationCollection.contact,
    ]),
    "",
    section(sections.thirdPartyAccess.title, [
      sections.thirdPartyAccess.content,
      "",
      sections.thirdPartyAccess.note,
      "",
      ...privacyLinks.map((item) => `- ${item.name}: ${item.href}`),
      "",
      sections.thirdPartyAccess.disclosure,
      "",
      ...(sections.thirdPartyAccess.reasons as string[]).map((reason) => `- ${reason}`),
    ]),
    "",
    section(sections.dataRetention.title, [sections.dataRetention.content]),
    "",
    section(sections.security.title, [sections.security.content]),
    "",
    section(sections.changes.title, [
      sections.changes.content,
      "",
      sections.changes.effective,
    ]),
    "",
    section(sections.consent.title, [sections.consent.content]),
  ].join("\n");
}

function renderDeleteAccountMarkdown() {
  return [
    "---",
    "title: Delete Account",
    `url: ${toAbsoluteUrl("/account/delete-account")}`,
    "---",
    "",
    "# Delete Account",
    "",
    "## Delete with app",
    "",
    'In the menu at the top right, log in and then click on "Delete Account".',
    "",
    "## Request deletion without the app",
    "",
    "Send an email to compliance@mobifit.app using the email address you used to create the account. All data will be permanently deleted.",
  ].join("\n");
}

function renderUpdatePasswordMarkdown() {
  return [
    "---",
    "title: Change Password",
    `url: ${toAbsoluteUrl("/account/update-password")}`,
    "---",
    "",
    "# Change Password",
    "",
    "You must access this link on a device with MobiFit installed.",
  ].join("\n");
}

export async function renderMarkdownForPath(pathname: string) {
  switch (pathname) {
    case "/":
      return renderHomeMarkdown();
    case "/alternativas":
      return renderAlternativesMarkdown();
    case "/help":
      return renderHelpMarkdown();
    case "/privacy":
      return renderPrivacyMarkdown();
    case "/account/delete-account":
      return renderDeleteAccountMarkdown();
    case "/account/update-password":
      return renderUpdatePasswordMarkdown();
    default:
      return null;
  }
}

export { estimateMarkdownTokens };
