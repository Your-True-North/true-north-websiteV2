// Result emails for the Anger Decoder.
//
// COPY RULES for every string in this file:
//   No dashes of any kind. Not hyphens as punctuation, not en dashes, not em
//   dashes. No sentence that announces what the next sentence is about to do.
//   No metaphors, no analogies, no three beat rhythmic constructions. Short
//   sentences. Plain words. Questions put back to the reader. If a line cannot
//   be pictured, cut it.
//
// All five result emails are written (22 Dec 2026).

import { DECODER_PATH } from './config'
import { ROOT_NAMES, type Root } from './questions'

export const AI_TOKEN = '[AI_PERSONALISATION_PARAGRAPH]'
export const SECONDARY_TOKEN = '[SECONDARY_ROOT_PARAGRAPH]'

export type EmailTemplate = {
  subject: string
  preview: string
  /** Paragraphs. Two entries are replaced at send time by the tokens above. */
  body: string[]
}

/** The MAP call. Moved here from the result screen (True, 22 Dec 2026). */
const CALL_URL = 'https://calendly.com/callwithmason/the-map'
const CALL_LINE = 'Book your free discovery call'

/* ────────────────────────────────────────────────────────────────
   RESULT EMAILS. Written 22 Dec 2026 in True's voice, for his approval.
   One per root. Each opens with the same line the result screen shows,
   gives one thing to try today, and ends with one ask: the MAP call
   (the link itself is added as the footer).
   ──────────────────────────────────────────────────────────────── */

const CALL_ASK =
  "If you want to work on this properly, that's what The MAP is for."

const WOUND: EmailTemplate = {
  subject: "Your result: The Wound",
  preview: "Where your anger might be coming from, and one thing to try today.",
  body: [
    "My man,",
    "Your answers point to The Wound. Your anger is protecting you from something that hurt you in the past and never healed, usually from being made to feel small or judged.",
    "Your anger is doing a job. It's like a bodyguard. It's there to protect you from feeling the shame of being made to feel like you didn't matter.",
    "Back then it probably helped. The problem is your nervous system hasn't been informed that that danger no longer exists. So when you hear a certain tone of voice, someone talks over you or corrects you in front of people, it jumps in before you've had a chance to think.",
    AI_TOKEN,
    "It's usually the people closest to you who get the most of it, because they're the ones you feel safe with.",
    SECONDARY_TOKEN,
    "The simplest thing you can try tonight is to sit in stillness. Find some silence, with no music and nothing else, maybe just before you go to sleep, and notice if you feel anything before you try to change it.",
    "Any discomfort that comes up is more than likely what your anger is trying to protect you from feeling.",
    CALL_ASK,
    "Where you are now does not have to be where you end up.",
    "True 🙏🏾",
  ],
}

const COVER: EmailTemplate = {
  subject: "Your result: The Cover",
  preview: "What your anger might be protecting you from feeling.",
  body: [
    "My man,",
    "Your answers point to The Cover. Your anger is standing in front of something you're not allowing yourself to feel, usually stemming from a sadness or fear.",
    "Anger can feel easier than the sadness or fear it's protecting you from feeling, so it shows up first, in its many forms.",
    "I know this one well. I lived with anger for years, and when I stopped being angry was when I was most depressed. Looking back, it makes sense.",
    AI_TOKEN,
    SECONDARY_TOKEN,
    "The simplest thing you can try tonight is to sit in stillness. Find some silence, with no music and nothing else, maybe just before you go to sleep, and notice if you feel anything before you try to change it.",
    "Any discomfort that comes up is more than likely what your anger is trying to protect you from feeling.",
    CALL_ASK,
    "True 🙏🏾",
  ],
}

const SIGNAL: EmailTemplate = {
  subject: "Your result: The Signal",
  preview: "Your anger might be trying to tell you something.",
  body: [
    "My man,",
    "Your answers point to The Signal. Your anger is telling you something in your life isn't right, usually something you already know needs to change.",
    "It might be your relationship, your career or something in yourself, and the fact you're not changing it is causing that inner frustration.",
    "So you might find yourself getting petty and sweating the small stuff, even on days when nothing big has happened.",
    "There was a point in my life when I felt like something needed to change, but I ignored it, and because of that, life got a lot worse before it got better.",
    AI_TOKEN,
    SECONDARY_TOKEN,
    "The simplest thing you can try tonight is to sit in stillness. Find some silence, with no music and nothing else, maybe just before you go to sleep, and notice if you feel anything before you try to change it.",
    "Any discomfort that comes up is more than likely what your anger is trying to protect you from feeling.",
    CALL_ASK,
    "True 🙏🏾",
  ],
}

const TOOL: EmailTemplate = {
  subject: "Your result: The Tool",
  preview: "Where you learned that anger gets things done.",
  body: [
    "My man,",
    "Your answers point to The Tool. Your anger is something you learned to use to get what you need, usually because it once worked.",
    "You probably grew up around anger and saw that it got results. Maybe it was the only way people would listen to you. When you get angry, things happen and people listen.",
    "This was true for me. My anger seemed to get things done, but I didn't realise it was doing a lot more harm than good in the long run.",
    AI_TOKEN,
    "The people around you pay for it. They start agreeing just to keep the peace, and you can't tell if they're with you or just scared of you.",
    SECONDARY_TOKEN,
    "The simplest thing you can try tonight is to sit in stillness. Find some silence, with no music and nothing else, maybe just before you go to sleep, and notice if you feel anything before you try to change it.",
    "Any discomfort that comes up is more than likely what your anger is trying to protect you from feeling.",
    CALL_ASK,
    "True 🙏🏾",
  ],
}

const OVERLOAD: EmailTemplate = {
  subject: "Your result: The Overload",
  preview: "What happens when you have nothing left.",
  body: [
    "My man,",
    "Your answers point to The Overload. Your anger is what comes out when you're exhausted, usually from going too long without rest.",
    "When life is going well, you have more patience and more time for people. When you're worn out, there's nothing left, so the small things get to you first.",
    "A lot of us keep busy so we don't have to stop, and the tiredness builds up until it lands on someone who didn't deserve it.",
    AI_TOKEN,
    SECONDARY_TOKEN,
    "The simplest thing you can try tonight is to sit in stillness. Find some silence, with no music and nothing else, maybe just before you go to sleep, and notice if you feel anything before you try to change it.",
    "Any discomfort that comes up is more than likely what your anger is trying to protect you from feeling.",
    CALL_ASK,
    "True 🙏🏾",
  ],
}

export const TEMPLATES: Record<Root, EmailTemplate> = {
  wound: WOUND,
  cover: COVER,
  signal: SIGNAL,
  tool: TOOL,
  overload: OVERLOAD,
}

/* ────────────────────────────────────────────────────────────────
   SECONDARY ROOT PARAGRAPHS
   One per dominant and secondary pair. Twenty in total.
   ──────────────────────────────────────────────────────────────── */

export const SECONDARY_PARAGRAPHS: Record<Root, Record<Root, string>> = {
  wound: {
    wound: "",
    cover: "There's a second thing in your result, and that's The Cover. You keep a lot of it in, so it comes out later at someone who didn't do anything.",
    signal: "There's a second thing in your result, and that's The Signal. Something in your life right now really isn't right, and something that hurt you in the past makes it feel even bigger.",
    tool: "There's a second thing in your result, and that's The Tool. When you need things to happen, your anger makes them happen, and afterwards you tell yourself it was needed.",
    overload: "There's a second thing in your result, and that's The Overload. When you're tired, there's nothing holding the old hurt back, so it comes up fast.",
  },
  cover: {
    wound: "There's a second thing in your result, and that's The Wound. Underneath what you're holding in is something that hurt you in the past and never healed.",
    cover: "",
    signal: "There's a second thing in your result, and that's The Signal. Some of what you're holding in is telling you something in your life isn't right.",
    tool: "There's a second thing in your result, and that's The Tool. When holding it in stops working, you use your anger on purpose, and that's the side people remember.",
    overload: "There's a second thing in your result, and that's The Overload. Holding it all in wears you out, which is why the small things get to you first.",
  },
  signal: {
    wound: "There's a second thing in your result, and that's The Wound. What's happening now is real, but it's also bringing up something that hurt you in the past, which is why your reaction feels bigger than the moment.",
    cover: "There's a second thing in your result, and that's The Cover. You know what's wrong, but you haven't said it, so the anger has nowhere to go.",
    signal: "",
    tool: "There's a second thing in your result, and that's The Tool. When nobody listens, you turn the anger up on purpose to make things change.",
    overload: "There's a second thing in your result, and that's The Overload. When you're worn out, it's hard to tell a real problem from a small one.",
  },
  tool: {
    wound: "There's a second thing in your result, and that's The Wound. You may have learned to use anger from someone who used it on you.",
    cover: "There's a second thing in your result, and that's The Cover. Most of the time you keep it in, so nobody sees it coming when it comes out.",
    signal: "There's a second thing in your result, and that's The Signal. You mostly use it when something really isn't right, which is why it keeps feeling justified.",
    tool: "",
    overload: "There's a second thing in your result, and that's The Overload. When you're tired, you use it for things that never needed it.",
  },
  overload: {
    wound: "There's a second thing in your result, and that's The Wound. When you're tired, old hurts come up more easily, so rest matters more for you than you might think.",
    cover: "There's a second thing in your result, and that's The Cover. You hold a lot in all day, and that wears you out by the evening.",
    signal: "There's a second thing in your result, and that's The Signal. Some of what's wearing you out is a real problem you haven't dealt with yet, and sleep won't fix that part.",
    tool: "There's a second thing in your result, and that's The Tool. When you're tired, anger feels like the quickest way to get control back.",
    overload: "",
  },
}

/* ────────────────────────────────────────────────────────────────
   SAFETY EMAIL
   Sent instead of everything else when flagSafety is true. No offer, no
   upsell, no link to the Reset, no link to the community.
   ──────────────────────────────────────────────────────────────── */

export const RESPECT_LINE =
  'If any of this has become physical, there is a phoneline for men who are worried about their own behaviour. Respect, 0808 8024 040. Free and confidential.'

export function buildSafetyEmail(dominant: Root): { subject: string; html: string; text: string } {
  const name = ROOT_NAMES[dominant]
  const body = [
    `Your result came back as ${name}.`,
    'Before anything else, one practice.',
    'When the heat starts to rise, put both feet flat on the floor and let your breath out for longer than you take it in. Six or seven rounds. You are not trying to feel calm. You are giving your body one thing to do that is not the next move.',
    'Do that today, once, when nothing is happening. It works better if your body already knows it.',
    RESPECT_LINE,
    'True',
  ]
  return {
    subject: 'Your result, and one thing to do first',
    html: renderHtml(body),
    text: body.join('\n\n'),
  }
}

/* ────────────────────────────────────────────────────────────────
   RENDERING
   Markup matches lib/kyn-reminder-email.ts so every KYN email looks the same.
   ──────────────────────────────────────────────────────────────── */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderHtml(paragraphs: string[], footerLinkHref?: string): string {
  // Plain, like True's own Kit emails (the "Text only" template): no fonts,
  // no colours, no boxes. The call link is an ordinary underlined line.
  const body = paragraphs
    .filter((p) => p && p.trim().length > 0)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('\n')

  const footer = footerLinkHref
    ? `\n<p><a href="${footerLinkHref}" style="text-decoration: underline;">${escapeHtml(CALL_LINE)}</a></p>`
    : ''

  return `<table cellpadding="0" cellspacing="0" style="width:100%;margin:0 auto"><tbody><tr><td>
${body}${footer}
</td></tr></tbody></table>`
}

export type BuiltEmail = { subject: string; preview: string; html: string; text: string }

/**
 * Assembles the result email. The AI paragraph is dropped entirely when the
 * personalisation call returned nothing.
 */
export function buildResultEmail(
  dominant: Root,
  secondary: Root,
  aiParagraph: string,
  siteOrigin: string,
  /** Only name a second result when it scored close to the main one. */
  closeCall = false
): BuiltEmail {
  const template = TEMPLATES[dominant]
  const secondaryParagraph = closeCall ? SECONDARY_PARAGRAPHS[dominant][secondary] || '' : ''

  const paragraphs = template.body
    .map((p) => {
      if (p === AI_TOKEN) return aiParagraph.trim()
      if (p === SECONDARY_TOKEN) return secondaryParagraph
      return p
    })
    .filter((p) => p.length > 0)

  return {
    subject: template.subject,
    preview: template.preview,
    html: renderHtml(paragraphs, CALL_URL),
    text: [...paragraphs, '', `${CALL_LINE}: ${CALL_URL}`].join('\n\n'),
  }
}

/** Exported so the result screen and the decoder can share one source. */
export { DECODER_PATH }
