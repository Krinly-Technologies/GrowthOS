'use client';

import { cn } from '@krinly/ui/lib/utils';
import { type SyntheticEvent, useId, useRef, useState, useSyncExternalStore } from 'react';
import { CtaArrow, ctaClass } from './cta';

const INTERESTS = [
  'Bringing in more customers',
  'Converting more enquiries',
  'Understanding revenue',
  'All of it',
] as const;

const subscribe = () => () => undefined;

/**
 * Demo request — DEVELOPMENT PREVIEW. There is no supported lead-submission endpoint yet, so the
 * form never sends, stores or logs what is typed; submitting validates locally, says plainly that
 * nothing was sent, and clears the fields. Disabled until hydrated so a script-less submit can't
 * put details into the URL. See docs/frontend/phase-09a-handoff.md for the integration needed.
 */
export function DemoForm() {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [status, setStatus] = useState<'idle' | 'preview'>('idle');
  const form = useRef<HTMLFormElement>(null);
  const statusId = useId();

  const onSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    form.current?.reset();
    setStatus('preview');
  };

  return (
    <form ref={form} onSubmit={onSubmit} aria-describedby={statusId} className="grid gap-7">
      <fieldset disabled={!ready} className="grid gap-6">
        <legend className="sr-only">Your details</legend>
        <TextField label="Your name" name="name" autoComplete="name" required />
        <TextField label="Work email" name="email" type="email" autoComplete="email" required />
        <TextField label="Business name" name="business" autoComplete="organization" required />
        <div className="grid gap-3">
          <p id="interest-label" className="text-[14px] font-semibold text-snow">
            What would you most like to grow? <span className="font-normal text-fog">Optional</span>
          </p>
          <div role="radiogroup" aria-labelledby="interest-label" className="flex flex-wrap gap-2">
            {INTERESTS.map((interest) => (
              <label key={interest} className="cursor-pointer">
                <input type="radio" name="interest" value={interest} className="peer sr-only" />
                <span
                  className={cn(
                    'inline-flex min-h-11 items-center rounded-full px-4 text-[14px] font-medium text-fog transition-all duration-300',
                    'shadow-[inset_0_0_0_1px_rgb(238_242_247/0.16)] hover:text-snow hover:shadow-[inset_0_0_0_1px_rgb(238_242_247/0.4)]',
                    'peer-checked:bg-mint peer-checked:text-midnight peer-checked:shadow-none',
                    'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-mint',
                  )}
                >
                  {interest}
                </span>
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      <div className="grid gap-4 border-t border-hair pt-6">
        <p className="flex items-start gap-2.5 text-[13px] leading-snug text-fog">
          <span aria-hidden="true" className="mt-1 size-2 shrink-0 rounded-full bg-attention-dot" />
          <span>
            <span className="font-semibold text-snow">Development preview.</span> Requests
            aren&rsquo;t connected yet — nothing you type here is sent or stored.
          </span>
        </p>
        <button
          type="submit"
          disabled={!ready}
          className={cn(
            ctaClass({ size: 'lg' }),
            'w-full justify-between disabled:opacity-60 sm:w-auto sm:justify-self-start',
          )}
        >
          Request a demo
          <CtaArrow size="lg" />
        </button>
        <p id={statusId} role="status" className="min-h-[1.5em] text-[14px] leading-snug text-snow">
          {status === 'preview'
            ? 'Preview only: your request was not sent, and the form has been cleared. Demo requests will open once the request service is connected.'
            : ''}
        </p>
      </div>
    </form>
  );
}

function TextField({
  label,
  name,
  type = 'text',
  autoComplete,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  const id = useId();
  return (
    <div className="group grid gap-2">
      <label htmlFor={id} className="text-[14px] font-semibold text-snow">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className={cn(
          'h-13 w-full border-0 border-b border-[rgb(238_242_247/0.22)] bg-transparent px-0 text-[18px] text-snow outline-none',
          'transition-[border-color] duration-300 placeholder:text-mist hover:border-[rgb(238_242_247/0.45)] focus:border-mint focus-visible:outline-none',
          'user-invalid:border-[#ff9a8b]',
        )}
      />
    </div>
  );
}
