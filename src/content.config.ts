import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const money = z.number().nonnegative();
const webUrl = z.string().regex(/^https:\/\//, 'Use a full https:// link');
// The edit form saves a blank text field as an empty string.
const optionalUrl = z.preprocess((v) => (v === '' ? null : v), webUrl.nullable());

const providers = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/providers' }),
  schema: z.strictObject({ name: z.string().min(1), url: optionalUrl }),
});

// One file per plan. All prices are NZD including GST.
const plans = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/plans' }),
  schema: z
    .strictObject({
      sample: z.boolean(),
      category: z.literal('broadband'), // mobile gets its own fields later
      provider: reference('providers'),
      name: z.string().min(1),
      connection: z.enum(['fibre', 'wireless', 'satellite', 'copper']),
      downMbps: z.number().positive(),
      upMbps: z.number().positive(),
      dataCapGb: z.number().positive().nullable(), // null = unlimited
      contractMonths: z.number().int().nonnegative(), // 0 = open term
      monthlyPrice: money, // the normal price, after any promo
      promo: z
        .strictObject({ monthlyPrice: money, months: z.number().int().positive() })
        .nullable(),
      setupFee: money,
      modem: z.strictObject({ oneOff: money, monthly: money }).nullable(), // null = not supplied
      exitTerms: z.string().min(1),
      notes: z.string(),
      sourceUrl: optionalUrl,
      lastChecked: z.iso.date(),
    })
    .refine((p) => p.sample || p.sourceUrl, {
      message: 'Real plans need a sourceUrl',
      path: ['sourceUrl'],
    }),
});

export const collections = { providers, plans };
