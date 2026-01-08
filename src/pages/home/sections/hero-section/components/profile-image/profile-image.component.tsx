import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';
import profileImage from '@/assets/images/lazar-portfolio.png';

import type { ProfileImageProps } from './types';

const ProfileImage: React.FC<ProfileImageProps> = ({ inView, alt }) => {
  const { transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.2 }}
      className='relative order-1 lg:order-2 flex justify-center lg:justify-end'
    >
      <div className='relative group'>
        {/* Animated gradient border */}
        <div
          className='absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary via-accent-500 to-primary opacity-50 blur-sm group-hover:opacity-75 transition-opacity duration-500'
          style={{
            backgroundSize: '200% 200%',
            animation: prefersReducedMotion ? 'none' : 'gradient-shift 4s ease infinite',
          }}
        />

        {/* Outer decorative elements */}
        <div className='absolute -inset-6 rounded-3xl border border-border/20' />
        <div className='absolute -inset-10 rounded-[2rem] border border-border/10' />

        {/* Corner accents - animated */}
        <motion.div
          animate={prefersReducedMotion ? {} : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className='absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-primary rounded-tl-xl'
        />
        <motion.div
          animate={prefersReducedMotion ? {} : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          className='absolute -top-3 -right-3 w-10 h-10 border-t-2 border-r-2 border-primary rounded-tr-xl'
        />
        <motion.div
          animate={prefersReducedMotion ? {} : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className='absolute -bottom-3 -left-3 w-10 h-10 border-b-2 border-l-2 border-accent-500 rounded-bl-xl'
        />
        <motion.div
          animate={prefersReducedMotion ? {} : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          className='absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-accent-500 rounded-br-xl'
        />

        {/* Profile Image Container */}
        <div className='relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden shadow-2xl'>
          <img
            src={profileImage}
            alt={alt}
            className='w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105'
          />
          {/* Subtle overlay gradient */}
          <div className='absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
        </div>

        {/* Decorative dots pattern */}
        <div className='absolute -right-8 top-1/4 flex flex-col gap-2'>
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 0.3 + i * 0.15 } : { opacity: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className='w-1.5 h-1.5 rounded-full bg-primary'
            />
          ))}
        </div>
        <div className='absolute -left-8 bottom-1/4 flex flex-col gap-2'>
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 0.3 + i * 0.15 } : { opacity: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className='w-1.5 h-1.5 rounded-full bg-accent-500'
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileImage;
