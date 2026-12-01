import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactSplitCard } from '../components/ContactSplitCard';
import { PageHead } from '../components/PageHead';
import { CONTACT_META } from '../config/seo';

export const ContactPage: React.FC = () => {
  return (
    <>
      <PageHead meta={CONTACT_META} />
      <div className="pt-28 sm:pt-32">
        <section className="max-w-7xl mx-auto px-5 sm:px-8 ct-hero overflow-x-clip">
          <div className="pb-12 sm:pb-14 border-b border-slate-200/70 dark:border-white/10">
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

            <div className="mt-6 ct-eyebrow">
              CONTACT / 01 - LET&apos;S CONNECT
            </div>

            <div className="relative inline-block max-w-full my-[26px]">
              <h1 className="ct-title !my-0 text-[#0F172A] dark:text-[#f4f3ed] select-none">
                LET&apos;S MAKE
                <br />
                IT <span>HAPPEN.</span>
              </h1>
              <div className="ct-orb" aria-hidden="true" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#aaaaaa] max-w-[360px]">
                Have an idea, a challenge, or something exciting in mind? Tell us about it.
                We&apos;re here to make it happen.
              </p>

              <div className="flex items-center gap-[9px] text-[11px] font-medium tracking-wide text-slate-600 dark:text-[#c7c7be] whitespace-nowrap">
                <span className="ct-dot" />
                <span>OPEN FOR SELECT PROJECTS</span>
              </div>
            </div>
          </div>
        </section>

        <ContactSplitCard />
      </div>
    </>
  );
};

