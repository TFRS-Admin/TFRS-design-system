import * as React from 'react';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChoiceCardGroup } from '@/components/tfrs/choice-card';
import { cn } from '@/lib/utils';

// "Request a quote / schedule an install" for agencies on tx1rs.com.
// Adapted from 21st.dev "Appointment Booking Split" (booking-2): kept the split layout (promise panel + form) and
// the service-type cards; swapped the car-service fields for agency, unit and install window, and rebuilt it on
// Field / ChoiceCardGroup / Select so labels, errors and focus come from the system.
//
// onSubmit(values) -> Promise. Validation is on submit; the first invalid field gets focus.

const JOBS = [
  { value: 'new', title: 'New vehicle upfit', description: 'Full build on a new unit' },
  { value: 'transfer', title: 'Equipment transfer', description: 'Move gear to a replacement unit' },
  { value: 'repair', title: 'Repair or diagnostic', description: 'Lighting, siren, wiring' },
  { value: 'decommission', title: 'Decommission', description: 'Strip and prep for auction' },
];
const WINDOWS = [['asap', 'As soon as possible'], ['2w', 'Within 2 weeks'], ['month', 'Within a month'], ['quote', 'Just need a quote']];
const REQUIRED = { agency: 'Enter your agency', name: 'Enter a contact name', phone: 'Enter a phone number', email: 'Enter an email address', job: 'Choose a job type' };

export function QuoteRequest({ onSubmit, className, phone, promises = [
  { title: 'Equipment pricing first', text: 'You get a line-item build sheet with part numbers before anyone talks install.' },
  { title: 'Install after a walk-around', text: 'The shop looks at the unit, then quotes labor in writing.' },
  { title: 'One business day', text: 'An estimator answers, not an autoresponder.' },
] }) {
  const [v, setV] = React.useState({ agency: '', name: '', phone: '', email: '', job: 'new', units: '1', vehicle: '', window: 'quote', notes: '' });
  const [errors, setErrors] = React.useState({});
  const [busy, setBusy] = React.useState(false);
  const form = React.useRef(null);
  const set = (k) => (e) => { const val = e?.target ? e.target.value : e; setV((s) => ({ ...s, [k]: val })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })); };

  const submit = async (e) => {
    e.preventDefault();
    const errs = Object.fromEntries(Object.entries(REQUIRED).filter(([k]) => !String(v[k]).trim()));
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) errs.email = 'Enter an email like name@agency.gov';
    setErrors(errs);
    if (Object.keys(errs).length) { requestAnimationFrame(() => form.current?.querySelector('[aria-invalid="true"]')?.focus()); return; }
    setBusy(true);
    try { await onSubmit?.(v); } finally { setBusy(false); }
  };

  return (
    <div className={cn('grid overflow-hidden rounded-lg border bg-card lg:grid-cols-[2fr_3fr]', className)}>
      <aside className="relative grid content-start gap-6 border-b bg-secondary p-6 md:p-8 lg:border-b-0 lg:border-r">
        <div>
          <h2 className="type-h1">Request a quote</h2>
          <p className="mt-2 text-muted-foreground">Tell us the unit and the job. Sales will follow up with a written quote and hold an install window.</p>
        </div>
        <dl className="grid gap-3 border-t pt-4 text-sm">
          {promises.map(({ title, text }) => (<div key={title}><dt className="font-semibold">{title}</dt><dd className="text-muted-foreground">{text}</dd></div>))}
        </dl>
        {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-2 text-sm font-medium underline decoration-brand decoration-2 underline-offset-4"><Phone aria-hidden className="size-4" />Rather talk? Call {phone}</a>}
      </aside>

      <form ref={form} onSubmit={submit} noValidate className="grid gap-5 p-6 md:p-8" aria-label="Quote request">
        <div className="grid gap-4 sm:grid-cols-2 [&>*]:content-start">
          <Field label="Agency" required error={errors.agency}><Input autoComplete="organization" value={v.agency} onChange={set('agency')} /></Field>
          <Field label="Contact name" required error={errors.name}><Input autoComplete="name" value={v.name} onChange={set('name')} /></Field>
          <Field label="Phone" required error={errors.phone}><Input type="tel" autoComplete="tel" inputMode="tel" value={v.phone} onChange={set('phone')} /></Field>
          <Field label="Email" required error={errors.email}><Input type="email" autoComplete="email" value={v.email} onChange={set('email')} /></Field>
        </div>
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-sm font-medium">Job type</legend>
          <ChoiceCardGroup type="single" options={JOBS} value={v.job} onValueChange={set('job')} aria-label="Job type" />
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-[1fr_6rem_1fr] [&>*]:content-start">
          <Field label="Vehicle" hint="Year, make, model"><Input placeholder="2025 Tahoe PPV" value={v.vehicle} onChange={set('vehicle')} /></Field>
          <Field label="Units"><Input type="number" min={1} inputMode="numeric" value={v.units} onChange={set('units')} /></Field>
          <Field label="Install window">
            <Select value={v.window} onValueChange={set('window')}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{WINDOWS.map(([k, l]) => <SelectItem key={k} value={k}>{l}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
        </div>
        <Field label="Notes" hint="Equipment you already have, unit numbers, bid deadlines"><Textarea rows={3} value={v.notes} onChange={set('notes')} /></Field>
        <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-2xs text-muted-foreground">We only use this to answer your request.</p>
          <Button type="submit" variant="brand" size="lg" loading={busy}>Send request</Button>
        </div>
      </form>
    </div>
  );
}
