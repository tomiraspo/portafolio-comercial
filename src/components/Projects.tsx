import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectCaseStudy } from '../types/portfolio';
import { useLanguage } from '../Context/LanguageContext';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
  isEn: boolean;
  t: ReturnType<typeof useLanguage>['t'];
}

function getDisplayHost(liveUrl?: string): string {
  if (!liveUrl) return 'sistema-interno.app';
  if (liveUrl.includes('hotel-reserva')) return 'reservas.estudio-digital.app';
  if (liveUrl.includes('161-35-93-46') || liveUrl.includes('sslip.io')) {
    return 'turnos.estudio-digital.app';
  }
  if (liveUrl.includes('piscos')) return 'tienda.estudio-digital.app';
  return liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function ProjectCard({ project, index, isEn, t }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  const category = isEn ? project.categoryEn : project.category;
  const title = isEn ? project.titleEn : project.title;
  const impact = isEn ? project.impactEn : project.impact;

  const previewContent = !imgError ? (
    <img
      src={project.imageUrl}
      alt={title}
      onError={() => setImgError(true)}
      className="block h-full w-full object-cover"
    />
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
      <p className="max-w-full truncate text-sm text-neutral-500">
        {t.projects.previewLabel} · {title}
      </p>
      <p className="mt-1 max-w-full break-all text-xs text-neutral-400">
        {t.projects.captureHint}
        {project.imageUrl}
      </p>
    </div>
  );

  return (
    <article className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
      <div className="lg:col-span-8 min-w-0">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
          <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-white px-3.5 py-2.5 sm:px-4">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-200" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-200" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-200" />
            <span className="ml-2 truncate text-xs text-neutral-400">
              {getDisplayHost(project.liveUrl)}
            </span>
          </div>

          <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-neutral-100">
            {project.videoUrl ? (
              <video
                src={project.videoUrl}
                poster={imgError ? undefined : project.imageUrl}
                controls
                muted
                playsInline
                preload="metadata"
                className="block h-full w-full object-cover"
              />
            ) : project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={title}
                className="block h-full w-full"
              >
                {previewContent}
              </a>
            ) : (
              previewContent
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 lg:pl-4 min-w-0">
        <span className="text-xs text-neutral-400">
          0{index + 1} · {category}
        </span>

        <h3 className="mt-2 text-xl font-medium tracking-tight text-neutral-950 sm:text-2xl break-words">
          {title}
        </h3>

        <p className="mt-3 text-sm font-light leading-relaxed text-neutral-600 sm:mt-4 sm:text-base">
          {impact}
        </p>

        <p className="mt-4 text-xs text-neutral-500 break-words">
          {project.stack.join(' · ')}
        </p>

        {project.demoCredentials && (
          <p className="mt-4 border-l-2 border-neutral-200 pl-3 text-xs text-neutral-500 break-words">
            {t.projects.demoAccess}:{' '}
            <span className="text-neutral-800">{project.demoCredentials.user}</span> ·{' '}
            {t.projects.passLabel}{' '}
            <span className="text-neutral-800">{project.demoCredentials.pass}</span>
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-5 text-sm sm:mt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1 font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-600 transition-colors"
            >
              {t.projects.openDemo}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              {t.projects.sourceCode}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section id="proyectos" className="border-t border-neutral-200 py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-1 sm:mb-14 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-normal tracking-tight text-neutral-950 sm:text-3xl">
            {t.projects.heading}
          </h2>
          <span className="text-xs sm:text-sm text-neutral-500">{t.projects.label}</span>
        </div>

        <div className="space-y-16 sm:space-y-24">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isEn={isEn}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
