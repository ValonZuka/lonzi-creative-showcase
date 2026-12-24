import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { applicationSchema, priceSchema } from './academy-pricing';

export const getAcademyPrices = createServerFn({ method: 'GET' }).handler(async () => {
  try {
    const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
    const client = createClient<Database>(process.env['SUPABASE_URL']!, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey', key); return fetch(input, { ...init, headers }); } } });
    const { data, error } = await client.rpc('academy_public_prices');
    if (error) throw new Error('Pricing unavailable');
    return z.array(priceSchema).parse(data);
  } catch { return []; }
});
const submissionResult = z.object({ ok: z.boolean(), id: z.string().optional(), code: z.string().optional(), quotedCents: z.number().optional(), quoteType: z.string().optional(), duplicate: z.boolean().optional(), price: priceSchema.optional() });
export const submitAcademyApplication = createServerFn({ method: 'POST' }).inputValidator(applicationSchema).handler(async ({ data }) => {
  if (data.trap) return { ok: false, code: 'invalid' };
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const request = getRequest();
  // Only Cloudflare's trusted header is used; fall back to normalized email, not arbitrary forwarded IPs.
  const bucket = request.headers.get('cf-connecting-ip') ?? data.email.toLowerCase();
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(bucket));
  const hash = Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2,'0')).join('');
  const { data: result, error } = await supabaseAdmin.rpc('academy_submit', { p_name: data.name, p_email: data.email, p_program_id: data.programId, p_submission_key: data.submissionKey, p_expected_cents: data.expectedCents, p_bucket: hash });
  if (error) return { ok: false, code: 'unavailable' };
  const parsed = submissionResult.parse(result);
  // Persisted applications remain successful while target-inbox email setup awaits verification.
  return parsed;
});
export const listAcademyApplications = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ offset: z.number().int().min(0).default(0) })).handler(async ({ context, data }) => {
  const { data: owner, error: roleError } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (roleError || !owner) return { authorized: false as const, applications: [], total: 0 };
  const { data: rows, error, count } = await context.supabase.from('academy_applications').select('*', { count: 'exact' }).order('created_at', { ascending: false }).order('id').range(data.offset, data.offset+19);
  if (error) throw new Error('Applications could not be loaded.');
  return { authorized: true as const, applications: rows ?? [], total: count ?? 0 };
});
export const reviewAcademyApplication = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ id: z.string().uuid(), action: z.enum(['accept','reject','cancel']), alumni: z.boolean().default(false) })).handler(async ({ context, data }) => {
  const { data: owner } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (!owner) throw new Error('Owner access required.');
  const { error } = await context.supabase.rpc('academy_review', { p_application_id: data.id, p_action: data.action, p_alumni: data.alumni });
  if (error) throw new Error('Application could not be reviewed.');
  return { ok: true };
});
