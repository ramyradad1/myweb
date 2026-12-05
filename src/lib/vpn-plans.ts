/**
 * Free VPN plans, copied exactly from the live article
 * "Top 5 Free VPN Plans Compared: What You Actually Get (2026)",
 * checked on each vendor's own page on December 5, 2026.
 *
 * Do NOT invent or "fill in" figures here. Where a vendor page was
 * silent, the article says so and this file says "Not stated".
 * When the monthly check finds a change, update this file AND the
 * article together, and bump CHECKED_ON.
 */
export const VPN_CHECKED_ON = 'December 5, 2026';

export const VPN_ARTICLE_SLUG = 'top-5-free-vpn-plans-compared-2026';
export const VPN_VS_PAID_SLUG = 'free-vpn-vs-paid-which-should-you-use';

export interface VpnPlan {
  name: string;
  /** Monthly data allowance, exactly as the vendor page states it. */
  data: string;
  /** Data in GB for filtering/sorting. null = unlimited, -1 = not stated. */
  dataGb: number | null;
  devices: string;
  locations: string;
  account: string;
  notes: string;
  /** True when the free plan needs no account at all. */
  noSignup: boolean;
  /** True when the free plan allows unlimited devices / connections. */
  unlimitedDevices: boolean;
}

export const VPN_PLANS: VpnPlan[] = [
  {
    name: 'hide.me Free',
    data: 'Unlimited',
    dataGb: null,
    devices: '1 connection',
    locations: '8',
    account: 'No sign-up required',
    notes:
      "Free plan is 'always free, with no trials, payments, or sign-ups'. Vendor says free users get the same security as paid users, with zero logs.",
    noSignup: true,
    unlimitedDevices: false,
  },
  {
    name: 'Proton VPN Free',
    data: 'Unlimited, no speed limits',
    dataGb: null,
    devices: 'Not stated for the free plan',
    locations: 'Not stated for the free plan',
    account: 'Yes, free account',
    notes:
      'No ads. Figures like 110+ countries and 10 devices on the same page refer to paid plans, so they are not quoted for free users.',
    noSignup: false,
    unlimitedDevices: false,
  },
  {
    name: 'Windscribe Free',
    data: '10 GB with an email, 2 GB without',
    dataGb: 10,
    devices: 'Unlimited',
    locations: '10 country servers',
    account: 'Optional (email adds data)',
    notes: 'No card required. Vendor says paying Pro users fund the free tier and that it keeps no activity logs.',
    noSignup: false,
    unlimitedDevices: true,
  },
  {
    name: 'PrivadoVPN Free',
    data: '10 GB every 30 days',
    dataGb: 10,
    devices: '1',
    locations: '"A handful" of servers',
    account: 'Yes',
    notes:
      'Paid plans cover 10 devices. If you use up the 10 GB, the page says you can upgrade or connect to one of its free emergency servers.',
    noSignup: false,
    unlimitedDevices: false,
  },
  {
    name: 'TunnelBear',
    data: 'Not stated on its pricing page',
    dataGb: -1,
    devices: 'Unlimited (per its FAQ)',
    locations: 'Not stated on its pricing page',
    account: 'Not stated',
    notes:
      "Free tier is listed as 'Testing and limited usage'. Paid Unlimited from $3.33 per month; Teams $5.75 per user per month. The company says it publishes annual security audits.",
    noSignup: false,
    unlimitedDevices: true,
  },
];

/** Paid-price context from "Free VPN vs Paid VPN" (Security.org 2026 price guide). */
export const PAID_CONTEXT = {
  monthly: '$10-$13 per month',
  oneYear: '$4-$8 per month',
  twoYear: 'about $2 per month ($50-$100 per year)',
  note: 'Discounts of up to 70% for long-term plans are normal, and most providers offer a 30-day money-back guarantee.',
};
