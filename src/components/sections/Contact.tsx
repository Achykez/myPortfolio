'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ButtonSpinner } from '../ButtonSpinner';
import { Section, Eyebrow, SectionTitle, fadeInUp, revealProps } from './shared';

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
    <Section id="contact" {...revealProps}>
      <Eyebrow variants={fadeInUp}>Contact</Eyebrow>
      <SectionTitle variants={fadeInUp}>Let&apos;s build something that ships.</SectionTitle>
      <Form variants={fadeInUp} onSubmit={handleSubmit(onSubmit)} autoComplete="off" noValidate>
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
        <Submit type="submit" disabled={isSubmitting} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          {isSubmitting && <ButtonSpinner />}
          {isSubmitting ? 'Sending…' : 'Send message'}
        </Submit>
        {status.type && <Status $type={status.type} role="status">{status.message}</Status>}
      </Form>
    </Section>
  );
}

const Form = styled(motion.form)`display: grid; gap: 1.25rem; max-width: 640px;`;
const Field = styled.div`
  display: grid; gap: 0.5rem;
  label { font-size: 0.85rem; font-weight: 600; color: ${({ theme }) => theme.colors.textSecondary}; }
  input, textarea {
    font: inherit; padding: 0.9rem 1rem; border-radius: 12px; resize: vertical;
    color: ${({ theme }) => theme.colors.text}; background: ${({ theme }) => theme.colors.card};
    border: 1px solid ${({ theme }) => theme.colors.border}; backdrop-filter: blur(14px);
    transition: border-color 0.2s;
  }
  input:focus, textarea:focus { outline: none; border-color: ${({ theme }) => theme.colors.accent}; }
`;
const Err = styled.span`font-size: 0.85rem; color: #f87171;`;
const Submit = styled(motion.button)`
  display: inline-flex; justify-content: center; align-items: center; gap: 0.6rem; justify-self: start;
  padding: 0.95rem 1.8rem; border: 0; border-radius: 12px; font: inherit; font-weight: 600; cursor: pointer;
  background: ${({ theme }) => theme.colors.button}; color: #06121f;
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;
const Status = styled.p<{ $type: 'success' | 'error' }>`
  padding: 0.9rem 1rem; border-radius: 12px; font-size: 0.95rem;
  color: ${({ $type }) => ($type === 'success' ? '#34d399' : '#f87171')};
  border: 1px solid currentColor;
`;
