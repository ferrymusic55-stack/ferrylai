import { portfolioContact } from "./contact";

export interface ConciergeOption {
  id: "project-fit" | "budget-range" | "working-process" | "contact-ferry";
  label: string;
  title: string;
  reply: string[];
}

export const conciergeOpening =
  "I can help with collaborations, budget range, process, and the fastest way to reach Ferry directly.";

export const conciergeOptions: ConciergeOption[] = [
  {
    id: "project-fit",
    label: "Project fit",
    title: "Project fit",
    reply: [
      "Ferry is best suited for projects where music needs to shape identity, atmosphere, or audience memory rather than simply fill space.",
      "That usually includes sonic branding, game music strategy, artist-facing production, AI music systems, and live performance direction."
    ]
  },
  {
    id: "budget-range",
    label: "Budget range",
    title: "Budget range",
    reply: [
      "Budget depends on scope, timeline, rights, and whether the work is campaign-led, release-led, or system-led.",
      "The fastest way to qualify is to share your goal, format, delivery window, and whether you need strategy, production, or full-cycle direction."
    ]
  },
  {
    id: "working-process",
    label: "Working process",
    title: "Working process",
    reply: [
      "Most collaborations begin with positioning: what the project needs to feel like, what role music should play, and what outcome matters commercially or creatively.",
      "From there, Ferry typically moves through direction, production development, review, and final delivery or launch support."
    ]
  },
  {
    id: "contact-ferry",
    label: "Contact Ferry",
    title: "Contact Ferry",
    reply: [
      `For direct contact, reach Ferry via Xiaohongshu (${portfolioContact.xiaohongshu.handle}), WeChat (${portfolioContact.wechat.handle}), or email at info@trimusic.cn.`,
      "If you already know the project type, include your timeline, scope, and target outcome so the conversation can move faster."
    ]
  }
];
