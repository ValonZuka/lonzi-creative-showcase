import { useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { courses } from '@/lib/courses';
import { useLocale } from '@/lib/i18n';
import { applicationSchema, formatEuros, priceLabels, type AcademyPrice } from '@/lib/academy-pricing';
import { submitAcademyApplication } from '@/lib/academy.functions';

const errors: Record<string,string> = { rate_limit: 'Too many attempts. Please try again later.', closed: 'This program is not open for applications.', duplicate: 'An application for this email and program already exists. Contact us for help.', price_changed: 'The price has changed. Review the updated quote and submit again.', unavailable: 'Your application could not be saved. Please try again.', invalid: 'Your application could not be saved. Please try again.' };
export function AcademyApplication({ prices, selectedProgram, onSelect }: { prices: AcademyPrice[]; selectedProgram: string; onSelect: (id: string) => void }) {
  const { t, locale } = useLocale();
  const [fields, setFields] = useState({ name: '', email: '', trap: '' });
  const [error, setError] = useState('');
  const [received, setReceived] = useState(false);
  const key = useRef<string | null>(null);
  const client = useQueryClient();
  const submit = useServerFn(submitAcademyApplication);
  const mutation = useMutation({ mutationFn: submit, onSuccess: async result => { if (result.ok) { setReceived(true); setError(''); } else { setError(errors[result.code ?? 'unavailable'] ?? errors['unavailable']!); } await client.invalidateQueries({ queryKey: ['academy-prices'] }); }, onError: () => setError(errors['unavailable']!) });
  const price = prices.find(p => p.programId === selectedProgram);
  return <div id="academy-application" className="mt-12 scroll-mt-28 border border-border bg-card/70 p-7 md:p-9">
    <h3 className="text-2xl font-medium text-foreground">{t('Apply to Academy')}</h3>
    {received ? <div role="status" className="mt-5 space-y-2"><p>{t('Your application has been received. We will contact you about the next steps.')}</p><p className="text-sm text-muted-foreground">{t('This does not confirm payment or enrollment.')}</p></div> : <form noValidate className="mt-6 grid gap-5 md:grid-cols-2" onSubmit={event => {
      event.preventDefault(); if (mutation.isPending) return;
      key.current ??= crypto.randomUUID();
      const parsed = applicationSchema.safeParse({ ...fields, programId: selectedProgram, submissionKey: key.current, expectedCents: price?.amountCents ?? 0 });
      if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Select an open program.'); return; }
      setError(''); mutation.mutate({ data: parsed.data });
    }}>
      <label className="space-y-2 text-sm"><span>{t('Full name')}</span><Input name="name" autoComplete="name" value={fields.name} maxLength={100} onChange={e => setFields({ ...fields, name: e.target.value })} disabled={mutation.isPending} /></label>
      <label className="space-y-2 text-sm"><span>{t('Email address')}</span><Input name="email" type="email" autoComplete="email" maxLength={254} value={fields.email} onChange={e => setFields({ ...fields, email: e.target.value })} disabled={mutation.isPending} /></label>
      <fieldset className="md:col-span-2"><legend className="mb-3 text-sm">{t('Selected program')}</legend><div className="flex flex-wrap gap-3">{courses.filter(course => prices.some(p => p.programId === course.id && p.open)).map(course => <label key={course.id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm"><input type="radio" name="program" value={course.id} checked={selectedProgram === course.id} onChange={() => onSelect(course.id)} disabled={mutation.isPending} />{t(course.title)}</label>)}</div></fieldset>
      <div className="hidden" aria-hidden="true"><label>Website<Input tabIndex={-1} autoComplete="off" value={fields.trap} onChange={e => setFields({ ...fields, trap: e.target.value })} /></label></div>
      <div className="space-y-2 md:col-span-2"><p className="font-medium">{t('Provisional quote')}: {price ? `${formatEuros(price.amountCents,locale)} · ${t(priceLabels[price.type])}` : t('Select an open program.')}</p><p className="text-sm text-muted-foreground">{t('The quote is provisional. The final price is assigned on acceptance; submitting does not reserve an Early Bird place.')}</p><p className="text-sm text-muted-foreground">{t('We use your name and email to review your application and contact you about it.')}</p></div>
      {error && <p role="alert" className="text-sm text-destructive md:col-span-2">{t(error)}</p>}
      <Button type="submit" className="w-fit" disabled={mutation.isPending || !price?.open}>{t(mutation.isPending ? 'Submitting…' : 'Submit application')}</Button>
    </form>}
  </div>;
}
