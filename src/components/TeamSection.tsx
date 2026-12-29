import {useState} from 'react';
import {motion} from 'motion/react';
import {siteConfig, type TeamMember} from '../config/siteConfig';
import {useLanguage} from '../context/LanguageContext';

function TeamPortrait({member}: {member: TeamMember}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(member.imageUrl) && !imgFailed;

  if (showImage) {
    return (
      <img
        src={member.imageUrl}
        alt={member.imageAlt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D1628] via-[#16233B] to-[#080E1A] p-6 text-center text-[#FAF8F4]">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D6B260]/50 bg-[#0D1628] font-serif text-xl font-semibold tracking-wider text-[#D6B260]">
        {member.initials}
      </div>
      <p className="mt-4 text-sm font-medium text-[#FAF8F4]">{member.namePlaceholder}</p>
    </div>
  );
}

export function TeamSection() {
  const {t} = useLanguage();

  return (
    <section id="team" className="py-4 sm:py-6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 py-11 sm:py-20">
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
              {t.team.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
              {t.team.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
              {t.team.subheading}
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {siteConfig.team.map((member, idx) => {
              const localized = t.team.members[idx];
              return (
                <motion.article
                  key={member.id}
                  initial={{opacity: 0, y: 28}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.14}}
                  transition={{
                    duration: 0.9,
                    delay: 0.12 + idx * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="figma-card grid grid-cols-1 overflow-hidden rounded-2xl sm:grid-cols-12"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#F5F1E8] dark:bg-[#131F35] sm:col-span-5 sm:aspect-auto sm:min-h-[290px]">
                    <TeamPortrait member={member} />
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:col-span-7 sm:p-8">
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#9C7625] dark:text-[#D6B260]">
                      {localized?.role ?? member.role}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                      {member.namePlaceholder}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                      {localized?.bio ?? member.bioPlaceholder}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
