'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ButtonSpinner } from '../ButtonSpinner';
import { socialLinks } from '../../data';
import { Section, SectionHead, SectionTitle, iconMap, printedPrimary } from './shared';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(1, 'Message is required'),
  honey: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

export function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', message: '', honey: '' },
  });
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const onSubmit = async (data: FormData) => {
    if (data.honey) return;
    setStatus({ type: null, message: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      });
      const body = await res.json();
      if (res.ok) {
        setStatus({ type: 'success', message: "Message sent. I'll get back to you soon." });
        reset();
      } else {
        setStatus({ type: 'error', message: body.error || 'Failed to send message. Please try again.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again later.' });
    }
  };

  return (
    <Band>
    <Section id="contact">
      <SectionHead><SectionTitle>Contact</SectionTitle></SectionHead>
      <Big>Let&apos;s build something that ships.</Big>
      <Layout>
        <Aside>
          <p>Open to new opportunities.</p>
          <Socials>
            {socialLinks.map((l) => (
              <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer">
                {iconMap[l.icon]}{l.name}
              </a>
            ))}
          </Socials>
        </Aside>
        <Form onSubmit={handleSubmit(onSubmit)} autoComplete="off" noValidate>
          <Field>
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="Your name" {...register('name')} />
            {errors.name && <Err role="alert">{errors.name.message}</Err>}
          </Field>
          <Field>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@company.com" {...register('email')} />
            {errors.email && <Err role="alert">{errors.email.message}</Err>}
          </Field>
          <Field>
            <label htmlFor="message">Message</label>
            <textarea id="message" rows={6} placeholder="Tell me about the role or project" {...register('message')} />
            {errors.message && <Err role="alert">{errors.message.message}</Err>}
          </Field>
          <input type="text" {...register('honey')} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
          <Submit type="submit" disabled={isSubmitting}>
            {isSubmitting && <ButtonSpinner />}
            {isSubmitting ? 'Sending…' : 'Send message'}
          </Submit>
          {status.type && <Status $type={status.type} role="status">{status.message}</Status>}
        </Form>
      </Layout>
    </Section>
    </Band>
  );
}

/* The page's one ink band: the same tokens, re-pointed at the band colours. */
const Band = styled.div`
  --color-ink: var(--band-fg);
  --color-paper: var(--band-bg);
  --color-ink-2: color-mix(in oklab, var(--band-fg) 82%, transparent);
  --color-muted: color-mix(in oklab, var(--band-fg) 66%, transparent);
  --color-rule: color-mix(in oklab, var(--band-fg) 24%, transparent);
  --color-mark: color-mix(in oklab, var(--band-fg) 72%, transparent);
  --color-paper-hi: color-mix(in oklab, var(--band-fg) 7%, transparent);
  --color-paper-2: color-mix(in oklab, var(--band-fg) 12%, transparent);
  --color-focus: var(--color-accent);
  margin-top: var(--section-gap-s);
  padding-bottom: var(--section-gap-s);
  border-radius: 48px 48px 0 0;
  background: var(--band-bg);
  color: var(--band-fg);
  section { padding-top: var(--section-gap-s); }
`;
const Big = styled.p`
  max-width: 16ch;
  margin-bottom: var(--space-2xl);
  font-family: var(--font-display);
  font-size: var(--text-display);
  line-height: 1;
  letter-spacing: var(--tracking-display);
  text-wrap: balance;
`;
const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 6fr);
  gap: var(--gap-columns);
  align-items: start;
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: minmax(0, 1fr); }
`;
const Aside = styled.div`
  display: grid;
  gap: var(--space-md);
  align-content: start;
`;
const Socials = styled.div`
  display: grid;
  border-top: var(--rule-hair) solid var(--color-ink);
  a { display: flex; align-items: center; gap: var(--space-sm); min-height: 48px; border-bottom: var(--rule-hair) solid var(--color-rule); font-weight: 500; text-decoration: none; }
  a:hover { text-decoration: underline; text-decoration-color: var(--color-accent); text-decoration-thickness: 2px; text-underline-offset: 6px; }
  svg { font-size: 1.25rem; }
`;
const Form = styled.form`display: grid; gap: var(--space-lg); max-width: 640px;`;
const Field = styled.div`
  display: grid; gap: var(--space-xs);
  label { font-size: var(--text-sm); font-weight: 500; color: var(--color-muted); }
  input, textarea {
    font: inherit; min-height: 48px; padding: var(--space-sm) var(--space-md); border-radius: var(--radius-control); resize: vertical;
    color: var(--color-ink); background: var(--color-paper-hi);
    border: var(--rule-hair) solid var(--color-muted);
    transition: border-color var(--dur-short) var(--ease-out);
  }
  input::placeholder, textarea::placeholder { color: var(--color-muted); }
  input:focus-visible, textarea:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; border-color: var(--color-ink); }
`;
const Err = styled.span`font-size: var(--text-sm); color: var(--color-error);`;
const Submit = styled.button`${printedPrimary} justify-self: start;`;
const Status = styled.p<{ $type: 'success' | 'error' }>`
  padding: var(--space-sm) var(--space-md); border-radius: var(--radius-control); font-size: var(--text-sm);
  color: ${({ $type }) => ($type === 'success' ? 'var(--color-success)' : 'var(--color-error)')};
  border: var(--rule-hair) solid currentColor;
`;
