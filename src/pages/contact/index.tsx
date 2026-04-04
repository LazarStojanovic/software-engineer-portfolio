import React, { useState } from 'react';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Mail, Github, Linkedin, Send, CheckCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

/** Min time between sends per browser (localStorage). Not a server-side per-user cap. */
const CONTACT_FORM_EMAILJS_THROTTLE_MS = 60_000;

const getEmailJsEnv = (): {
  publicKey: string;
  serviceId: string;
  templateId: string;
} | null => {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  if (!publicKey || !serviceId || !templateId) {
    return null;
  }
  return { publicKey, serviceId, templateId };
};

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setSubmitError(null);

    const config = getEmailJsEnv();
    if (!config) {
      setSubmitError(t('contact.errors.notConfigured'));
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const fromName = String(formData.get('name') ?? '').trim();
    const fromEmail = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    setIsSubmitting(true);
    try {
      await emailjs.send(
        config.serviceId,
        config.templateId,
        {
          from_name: fromName,
          from_email: fromEmail,
          message,
        },
        {
          publicKey: config.publicKey,
          blockHeadless: true,
          limitRate: {
            id: 'portfolio-contact',
            throttle: CONTACT_FORM_EMAILJS_THROTTLE_MS,
          },
        }
      );
      setIsSubmitted(true);
      form.reset();
    } catch (err: unknown) {
      if (err instanceof EmailJSResponseStatus && err.status === 429) {
        setSubmitError(t('contact.errors.rateLimited'));
      } else {
        setSubmitError(t('contact.errors.sendFailed'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks: {
    nameKey: 'github' | 'linkedin' | 'email';
    url: string;
    icon: typeof Github;
  }[] = [
    {
      nameKey: 'github',
      url: 'https://github.com',
      icon: Github,
    },
    {
      nameKey: 'linkedin',
      url: 'https://www.linkedin.com/in/lazar-stojanovic-7409051ba',
      icon: Linkedin,
    },
    {
      nameKey: 'email',
      url: 'mailto:stojanovic.lazar.lazar@gmail.com',
      icon: Mail,
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          {t('nav.contact')} - {t('hero.name')}
        </title>
        <meta name='description' content={t('contact.metaDescription')} />
      </Helmet>

      <div className='min-h-screen pt-24 pb-16 bg-background'>
        <div className='container-max section-padding'>
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
          >
            <Button asChild variant='ghost' className='mb-8'>
              <Link to='/'>
                <ArrowLeft className='mr-2 h-4 w-4' />
                {t('contact.backToHome')}
              </Link>
            </Button>

            <h1 className='page-title text-foreground mb-4'>{t('contact.headline')}</h1>
            <p className='text-xl text-muted-foreground mb-12 max-w-2xl'>{t('contact.intro')}</p>
          </motion.div>

          <div className='grid md:grid-cols-2 gap-12 max-w-5xl'>
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>{t('contact.form.title')}</CardTitle>
                  <CardDescription>{t('contact.form.description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className='text-center py-8'
                    >
                      <CheckCircle className='h-12 w-12 text-green-500 mx-auto mb-4' />
                      <h3 className='text-xl font-semibold mb-2'>
                        {t('contact.form.successTitle')}
                      </h3>
                      <p className='text-muted-foreground'>{t('contact.form.successBody')}</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className='space-y-4'>
                      {submitError ? (
                        <p
                          className='text-sm text-destructive rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2'
                          role='alert'
                        >
                          {submitError}
                        </p>
                      ) : null}
                      <div className='space-y-2'>
                        <Label htmlFor='name'>{t('contact.form.fields.name.label')}</Label>
                        <Input
                          id='name'
                          name='name'
                          placeholder={t('contact.form.fields.name.placeholder')}
                          required
                          disabled={isSubmitting}
                        />
                      </div>

                      <div className='space-y-2'>
                        <Label htmlFor='email'>{t('contact.form.fields.email.label')}</Label>
                        <Input
                          id='email'
                          name='email'
                          type='email'
                          placeholder={t('contact.form.fields.email.placeholder')}
                          required
                          disabled={isSubmitting}
                        />
                      </div>

                      <div className='space-y-2'>
                        <Label htmlFor='message'>{t('contact.form.fields.message.label')}</Label>
                        <Textarea
                          id='message'
                          name='message'
                          placeholder={t('contact.form.fields.message.placeholder')}
                          rows={5}
                          required
                          disabled={isSubmitting}
                        />
                      </div>

                      <Button type='submit' className='w-full' disabled={isSubmitting}>
                        {isSubmitting ? (
                          t('contact.form.submitting')
                        ) : (
                          <>
                            <Send className='mr-2 h-4 w-4' />
                            {t('contact.form.submit')}
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: 0.2 }}
              className='space-y-8'
            >
              <div>
                <h2 className='text-2xl font-semibold mb-4'>{t('contact.social.title')}</h2>
                <p className='text-muted-foreground mb-6'>{t('contact.social.intro')}</p>

                <div className='space-y-4'>
                  {socialLinks.map(link => (
                    <a
                      key={link.nameKey}
                      href={link.url}
                      target={link.nameKey === 'email' ? undefined : '_blank'}
                      rel={link.nameKey === 'email' ? undefined : 'noopener noreferrer'}
                      className='flex items-center gap-4 p-4 rounded-2xl border border-border bg-card hover:bg-accent transition-colors group'
                    >
                      <div className='w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
                        <link.icon className='h-5 w-5 text-primary' />
                      </div>
                      <span className='font-medium'>{t(`contact.social.${link.nameKey}`)}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className='bg-muted/50 rounded-2xl p-6 border border-border'>
                <h3 className='font-semibold mb-2'>{t('contact.status.title')}</h3>
                <div className='flex items-center gap-2'>
                  <span className='relative flex h-3 w-3'>
                    <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75' />
                    <span className='relative inline-flex rounded-full h-3 w-3 bg-green-500' />
                  </span>
                  <span className='text-muted-foreground'>{t('contact.status.open')}</span>
                </div>
                <p className='text-sm text-muted-foreground mt-2'>{t('contact.status.note')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
