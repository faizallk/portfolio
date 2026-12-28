'use client';

import { JSX, FC } from 'react';
import Button from '../components/Button';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Animation, Transition } from '@/lib/animation';

const Introsec: FC = (): JSX.Element => {

  const scrollDown = () => {
    const scrollTarget = window.innerWidth > 1500 ? 5000 : 6000;
    window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
  };

  return (
    <div className="mt-[120px] flex flex-col items-center justify-center bg-neutral-50 text-neutral-900 lg:mt-26 lg:h-[500px] dark:bg-neutral-950 dark:text-white/90">
      <motion.div
        {...Animation}
        transition={Transition(0.6)}
        className="relative mb-4 flex h-[180px] w-[180px] justify-center overflow-hidden rounded-full lg:h-[260px] lg:w-[260px]"
      >
        <Image
          alt="hero"
          src="/fk.jpg"
          onClick={() => window.open('https://github.com/faizallk', '_blank')}
          fill
          className="object-cover h-full w-full"
          priority
        />
      </motion.div>

      <motion.div
        {...Animation}
        transition={Transition(0.8)}
        className="p-4 pb-1 text-[26px] font-bold lg:text-[42px]"
      >
        Hey, I&apos;m{' '}
        <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent dark:from-cyan-300 dark:to-emerald-300">
          Faijal Khan
        </span>
      </motion.div>

      <motion.div
        {...Animation}
        transition={Transition(1.15)}
        className="max-w-[640px] px-4 pt-1 text-center text-[13px] leading-relaxed text-neutral-600 lg:text-[16px] dark:text-neutral-300"
      >
        Node.js-focused Full Stack Developer — I build fast, reliable web products with Node.js, React, Next.js and TypeScript.
      </motion.div>

      <motion.div
        {...Animation}
        transition={Transition(1.25)}
        className="max-w-[640px] px-4 pt-1 text-center text-[13px] leading-relaxed text-neutral-600 lg:text-[16px] dark:text-neutral-300"
      >
        At Alibros Infotech, I have shipped production platforms for hotels, billing, education and e-commerce — REST APIs, role-based access, payments and dashboards businesses use every day.
      </motion.div>

      <motion.div
        {...Animation}
        transition={Transition(1.35)}
        className="max-w-[640px] px-4 pt-1 text-center text-[13px] leading-relaxed text-neutral-600 lg:text-[16px] dark:text-neutral-300"
      >
        Available for opportunities — Remote | Hybrid | On-site, in India and the Gulf. Notice period: immediate to 10 days.
      </motion.div>

      <motion.div
        {...Animation}
        transition={Transition(1.45)}
        className="mt-[30px] flex space-x-4 lg:mt-[40px] lg:space-x-6"
      >
        <Button prop="View Resume" onClick={() => window.open('/faijal-khan-resume.pdf', '_blank')} />
        <Button prop="Get in Touch" onClick={scrollDown} />
      </motion.div>
    </div>
  );
};

export default Introsec;
