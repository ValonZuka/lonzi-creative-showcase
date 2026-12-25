import { z } from 'zod';
export const programIds = ['blockchain-fundamentals', 'fintech-blockchain', 'aws-cloud'] as const;
export const priceSchema = z.object({ programId: z.enum(programIds), open: z.boolean(), standardCents: z.number().int(), amountCents: z.number().int(), type: z.enum(['early_bird','holiday','standard','alumni']), remaining: z.number().int(), capacity: z.number().int(), alumniCents: z.number().nullable(), holidayEndsAt: z.string().nullable() });
export type AcademyPrice = z.infer<typeof priceSchema>;
export const applicationSchema = z.object({ name: z.string().trim().min(2, 'Enter your full name (2–100 characters).').max(100, 'Enter your full name (2–100 characters).'), email: z.string().trim().max(254, 'Enter a valid email address.').email('Enter a valid email address.'), programId: z.enum(['blockchain-fundamentals','fintech-blockchain'], { message: 'Select an open program.' }), submissionKey: z.string().uuid(), expectedCents: z.number().int().positive(), trap: z.string().max(200).default('') });
export function formatEuros(cents: number, locale: 'en'|'sq') { return new Intl.NumberFormat(locale === 'sq' ? 'sq-AL' : 'en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(cents/100); }
export const priceLabels = { early_bird: 'Early Bird · 15% off', holiday: 'Holiday Discount · 10% off', standard: 'Standard price', alumni: 'Alumni special price' } as const;
// Reference policy for tests. Production quotes and allocation run together in PostgreSQL.
export function calculatePrice(programId: typeof programIds[number], allocated: number, now: Date, alumni = false) {
  const base = programId === 'blockchain-fundamentals' ? 35000 : programId === 'fintech-blockchain' ? 25000 : 40000;
  if (programId === 'aws-cloud') return { cents: base, type: 'standard' };
  if (alumni && programId === 'fintech-blockchain') return { cents: 15000, type: 'alumni' };
  if (allocated < 20) return { cents: base * 85 / 100, type: 'early_bird' };
<<<<<<< HEAD
  if (now < new Date('2027-01-04T23:00:00Z')) return { cents: base * 90 / 100, type: 'holiday' };
=======
  if (now < new Date('2027-01-06T23:00:00Z')) return { cents: base * 90 / 100, type: 'holiday' };
>>>>>>> 558781a51593a5e0bc4746c3df015a5340be980a
  return { cents: base, type: 'standard' };
}
