import type { CategoryBaseline } from "./catalog";
import { detectCategory } from "./catalog";
import type { MarketingPack } from "./types";
import { hashString, seededRng } from "./utils";

/**
 * Generate the marketing asset pack.
 * DEMO MODE: category-tuned templates. PRODUCTION: route through OPENAI_API_KEY
 * with the product + category as context; this output is the fallback.
 */
export function generateMarketing(rawName: string): MarketingPack {
  const name = rawName.trim();
  const cat = detectCategory(name);
  const rng = seededRng(hashString("mkt|" + name.toLowerCase()));
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rng() * arr.length)];

  const hooks = buildHooks(name, cat, rng);

  const facebookAds = [
    {
      primaryText: `Tired of the old way? ${name} fixes it in seconds. Thousands of happy customers can't be wrong — and right now it ships free. Tap to see why it's selling out.`,
      headline: `Meet ${name} — The Upgrade You Didn't Know You Needed`,
      cta: "Shop Now",
    },
    {
      primaryText: `We almost can't keep ${name} in stock. If you've been on the fence, this is your sign. 30-day money-back guarantee, free shipping today only.`,
      headline: `${name}: Loved by 10,000+ Customers`,
      cta: "Get Yours",
    },
    {
      primaryText: `Stop scrolling. ${name} is the ${cat.label.toLowerCase()} hack going viral right now — and it's actually worth the hype. Limited stock, grab yours before it's gone.`,
      headline: `Why Everyone's Talking About ${name}`,
      cta: "Learn More",
    },
  ];

  const googleAds = [
    { headline: `${trim(name, 28)} — Official`, description: `Shop the ${cat.label.toLowerCase()} everyone's talking about. Free shipping & 30-day returns. Order today.` },
    { headline: `Buy ${trim(name, 24)} Online`, description: `Top-rated, in stock, ships fast. Join thousands of happy customers. Limited-time offer inside.` },
    { headline: `${trim(name, 22)} | 30% Off Today`, description: `Premium quality, money-back guarantee. See why it's a bestseller. Tap to claim your discount.` },
  ];

  const productDescription =
    `Say hello to ${name} — the ${cat.label.toLowerCase()} essential designed to make life easier. ` +
    `Built to solve a real, everyday problem, it delivers results you'll notice from day one. ` +
    `Premium materials, a thoughtful design, and a price that makes sense. ` +
    `Whether you're upgrading or buying your first, ${name} is the one people keep coming back for. ` +
    `Backed by our 30-day money-back guarantee and fast, free shipping — there's nothing to lose and a better day-to-day to gain.`;

  const emailSequence = [
    {
      subject: `Your ${name} is waiting 👀`,
      body: `Hey there,\n\nYou checked out ${name} — great taste. It's one of our fastest sellers for a reason. We saved your spot, but stock moves quickly.\n\nHere's 10% off to make it easy: WELCOME10\n\nTap below before it sells out.`,
    },
    {
      subject: `Why ${name} is worth it (real reviews inside)`,
      body: `Still thinking it over? Totally fair.\n\nHere's what customers keep saying: it just works, it arrived fast, and they wish they'd bought it sooner. ${name} comes with a 30-day money-back guarantee, so the risk is on us.\n\nYour 10% code WELCOME10 is still good — for now.`,
    },
    {
      subject: `Last call: your ${name} discount expires tonight`,
      body: `This is the final reminder — your 10% off (WELCOME10) expires at midnight.\n\n${name} is back in stock today, but at the current pace it won't be for long. If it's been on your mind, now's the moment.\n\nTap to grab yours.`,
    },
  ];

  const base = name.toLowerCase();
  const seoKeywords = [
    base,
    `best ${base}`,
    `${base} for sale`,
    `buy ${base} online`,
    `${base} review`,
    `${base} ${cat.key === "general" ? "deals" : cat.label.toLowerCase()}`,
    `affordable ${base}`,
    `${base} free shipping`,
    `is ${base} worth it`,
    `${base} vs alternatives`,
  ];

  const influencerDM =
    `Hi! 👋 Love your content — your audience feels like a perfect fit for ${name}. ` +
    `We'd love to send you one free to try, plus a commission on every sale from your code. ` +
    `No strings: if you love it, share it; if not, no worries. Want me to send the details?`;

  return {
    product: name,
    category: cat.label,
    tiktokHooks: hooks,
    facebookAds,
    googleAds,
    productDescription,
    emailSequence,
    seoKeywords,
    influencerDM,
  };
}

function trim(s: string, n: number): string {
  return s.length > n ? s.slice(0, n - 1).trim() + "…" : s;
}

function buildHooks(name: string, cat: CategoryBaseline, rng: () => number): string[] {
  const templates = [
    `POV: you just found the ${name} that actually works.`,
    `I was today years old when I discovered ${name}.`,
    `This ${name} broke the internet for a reason.`,
    `Stop buying ${cat.label.toLowerCase()} until you see this.`,
    `${name}, but make it 10x better.`,
    `Things TikTok made me buy: ${name} edition.`,
    `The ${name} that sold out 3 times this month.`,
    `Why is no one talking about this ${name}??`,
    `I tested viral ${cat.label.toLowerCase()} so you don't have to — ${name} won.`,
    `Your sign to finally get the ${name}.`,
    `This ${name} replaced 3 things in my house.`,
    `Watch me use ${name} for the first time (you'll want one).`,
    `Honestly? ${name} is worth every penny and here's proof.`,
    `Rating viral ${cat.label.toLowerCase()} — ${name} is a 10/10.`,
    `The ${name} hack that feels illegal to know.`,
    `Run, don't walk, to get this ${name}.`,
    `3 reasons ${name} is about to be everywhere.`,
    `Don't scroll — this ${name} changed my routine.`,
    `${name}: the glow-up your day needed.`,
    `Everyone asked where I got my ${name}. Here.`,
    `Tell me you need ${name} without telling me.`,
    `If you have this problem, ${name} is the fix.`,
    `I did NOT expect ${name} to be this good.`,
    `The most underrated ${cat.label.toLowerCase()} of the year: ${name}.`,
    `Add to cart: ${name} (you can thank me later).`,
    `What's in my cart? Mostly just ${name}.`,
    `This is your reminder that ${name} exists.`,
    `${name} but it actually lives up to the hype.`,
    `New obsession unlocked: ${name}.`,
    `Why ${name} is the best $20 I've spent all year.`,
    `Trust me, your future self wants the ${name}.`,
    `The ${name} that made my friends jealous.`,
    `Skeptical about ${name}? Same. Then I tried it.`,
    `Day 1 with ${name} vs day 30 (huge difference).`,
    `If ${name} goes viral again, don't say I didn't warn you.`,
    `The internet was right about ${name}.`,
    `${name} is the upgrade you didn't know you needed.`,
    `Spent way too long without ${name}. Don't be me.`,
    `Unboxing the ${name} that's all over my FYP.`,
    `Green flag: anyone who owns a ${name}.`,
    `${name} review nobody asked for but everybody needs.`,
    `How I use ${name} every single day.`,
    `The ${name} that's quietly taking over.`,
    `Okay the hype around ${name} is real.`,
    `Save this before ${name} sells out again.`,
    `Me explaining why everyone needs ${name}.`,
    `Plot twist: ${name} actually solved it.`,
    `This ${name} is the definition of worth it.`,
    `5 stars, would buy ${name} again immediately.`,
    `The ${name} that broke my "no more impulse buys" rule.`,
  ];
  // Deterministic shuffle so the same product yields a stable set of 50.
  const arr = [...templates];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, 50);
}
