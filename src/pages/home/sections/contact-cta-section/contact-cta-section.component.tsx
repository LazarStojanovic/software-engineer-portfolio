import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, MessageCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { timing, easing, animationVariants } from '../../hooks/use-animation';
import { useSectionAnimation } from '../../context';

import {
  AvailabilityBadge,
  ContactIcon,
  ContactInfo,
  RoleBadges,
  BackgroundEffects,
} from './components';

import type { ContactCTASectionProps } from './types';

const ContactCTASection: React.FC<ContactCTASectionProps> = ({ inView }) => {
  const { t } = useTranslation();
  const { prefersReducedMotion } = useSectionAnimation();

  const roles = [
    t('contactCta.roles.fullTime'),
    t('contactCta.roles.contract'),
    t('contactCta.roles.remote'),
  ];

  return (
    <section className='py-24 md:py-32 bg-gradient-to-b from-background to-primary/5 relative overflow-hidden'>
      <BackgroundEffects />

      <div className='container-max section-padding relative z-10'>
        <motion.div
          initial='hidden'
          animate={inView ? 'visible' : 'hidden'}
          variants={animationVariants.fadeUp}
          transition={{
            duration: prefersReducedMotion ? 0 : timing.slow,
            ease: easing.smooth,
          }}
          className='max-w-2xl mx-auto text-center'
        >
          <AvailabilityBadge inView={inView} status={t('contactCta.status')} />

          <ContactIcon inView={inView} />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: prefersReducedMotion ? 0 : timing.slow,
              delay: 0.15,
              ease: easing.decelerate,
            }}
            className='section-title mb-4'
          >
            {t('contactCta.headline')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: prefersReducedMotion ? 0 : timing.slow,
              delay: 0.2,
              ease: easing.decelerate,
            }}
            className='text-lg text-muted-foreground mb-8'
          >
            {t('contactCta.subheadline')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: prefersReducedMotion ? 0 : timing.slow,
              delay: 0.25,
              ease: easing.decelerate,
            }}
            className='flex flex-col sm:flex-row items-center justify-center gap-4'
          >
            <Button asChild size='lg' className='text-base group'>
              <Link to='/contact'>
                <MessageCircle className='mr-2 h-4 w-4' />
                {t('contactCta.primary')}
                <ArrowRight className='ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform' />
              </Link>
            </Button>
          </motion.div>

          <ContactInfo
            inView={inView}
            preferredEmail={t('contactCta.preferredEmail')}
            responseTime={t('contactCta.responseTime')}
          />

          <RoleBadges inView={inView} openToLabel={t('contactCta.openTo')} roles={roles} />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTASection;
