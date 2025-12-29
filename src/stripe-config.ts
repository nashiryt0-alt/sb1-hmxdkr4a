export interface StripeProduct {
  priceId: string;
  name: string;
  description: string;
  mode: 'payment' | 'subscription';
  price: number;
  currency: string;
  currencySymbol: string;
}

export const stripeProducts: StripeProduct[] = [
  {
    priceId: 'price_1SGawxJp6HwK22QxR3kKwu5b',
    name: 'Social Media Audit',
    description: 'Performance analysis of all platforms, competitor comparison, growth recommendations, PDF report, 30-min consultation.',
    mode: 'payment',
    price: 349.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGaw2Jp6HwK22QxuoQHGfmX',
    name: 'Content Strategy Blueprint',
    description: '30-day content calendar, audience & competitor analysis, hashtag research, posting schedule, 1-hour strategy call.',
    mode: 'payment',
    price: 599.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGaxKJp6HwK22QxpGtAsRLq',
    name: 'Website Graphics Bundle',
    description: '10 custom graphics, hero images, covers, banners, source files, 7-day unlimited revisions.',
    mode: 'payment',
    price: 799.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGavdJp6HwK22QxzPe3EMzQ',
    name: 'Brand Identity Package',
    description: 'Logo design (3 concepts), brand palette, typography, style guide, social media templates, all source files, 2 revisions.',
    mode: 'payment',
    price: 999.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGaxpJp6HwK22Qxp36PFQeQ',
    name: 'Video Content Bundle',
    description: 'Edit up to 15 videos, advanced transitions, captions, optimization, custom thumbnails, 7-day turnaround.',
    mode: 'payment',
    price: 1299.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGawUJp6HwK22Qxto2Wmosv',
    name: 'Video Production Package',
    description: 'Full-day filming, pro equipment & crew, up to 3 videos, advanced editing, color grading, sound design, raw footage.',
    mode: 'payment',
    price: 1899.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGasXJp6HwK22Qx8PLUH3yh',
    name: 'Starter Creator',
    description: 'Graphics Starter + Editing Starter, redesigns available, perfect for growing creators.',
    mode: 'subscription',
    price: 650.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGaqKJp6HwK22QxsqpsPPcK',
    name: 'Growth Starter',
    description: 'Graphics Starter + Strategy Starter Package, 10% savings, unified brand approach, coordinated content.',
    mode: 'subscription',
    price: 749.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGat6Jp6HwK22QxniJY41te',
    name: 'Pro Creator',
    description: 'Graphics + Strategy + Editing Professional, redesigns available, ideal for established creators.',
    mode: 'subscription',
    price: 1100.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGarCJp6HwK22QxkstKJiMB',
    name: 'Complete Creator',
    description: 'Graphics + Strategy + Editing Professional, redesigns available, 15% savings, priority support, dedicated account manager.',
    mode: 'subscription',
    price: 1500.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGateJp6HwK22QxGqE5fo1y',
    name: 'Elite Creator',
    description: 'All Enterprise packages + Recording, redesigns available, full content production team.',
    mode: 'subscription',
    price: 2100.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGarwJp6HwK22QxaJ3lObrW',
    name: 'Enterprise Suite',
    description: 'All Enterprise packages (Graphics + Strategy + Editing + Recording), redesigns, 20% savings, white-glove service, dedicated team, 24/7 VIP support.',
    mode: 'subscription',
    price: 2800.00,
    currency: 'aud',
    currencySymbol: 'A$'
  },
  {
    priceId: 'price_1SGaucJp6HwK22QxSrIOuV9M',
    name: 'Editing + Graphics Combo',
    description: 'Short-form video editing + professional graphics. Ideal for TikTok, Reels, Shorts.',
    mode: 'subscription',
    price: 450.00,
    currency: 'aud',
    currencySymbol: 'A$'
  }
];

export function getProductByPriceId(priceId: string): StripeProduct | undefined {
  return stripeProducts.find(product => product.priceId === priceId);
}

export function getOneTimeProducts(): StripeProduct[] {
  return stripeProducts.filter(product => product.mode === 'payment');
}

export function getSubscriptionProducts(): StripeProduct[] {
  return stripeProducts.filter(product => product.mode === 'subscription');
}