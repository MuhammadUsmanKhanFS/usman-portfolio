import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { profile, projectMedia, type Copy } from "@/content/copy";
import { useI18n } from "@/components/portfolio/language";

export function ResumeDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useI18n();

  function printResume() {
    document.body.classList.add("resume-printing");
    const cleanup = () => document.body.classList.remove("resume-printing");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/70" />
        <Dialog.Content className="sheet fixed inset-0 z-50 flex flex-col outline-none">
          <header className="no-print sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur sm:px-6">
            <Dialog.Title className="font-serif text-lg text-ink">{t.resume.bar}</Dialog.Title>
            <Dialog.Description className="sr-only">{t.resume.dialogLabel}</Dialog.Description>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={printResume}
                className="h-11 border border-line bg-paper px-4 text-sm text-ink"
              >
                {t.print}
              </button>
              <Dialog.Close className="inline-flex h-11 items-center gap-2 bg-cinnabar px-4 text-sm text-on-cinnabar">
                <X className="h-4 w-4" aria-hidden="true" />
                {t.close}
              </Dialog.Close>
            </div>
          </header>
          <div className="flex-1 overflow-y-auto">
            <article id="resume-print" className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8">
              <ResumeBody t={t} />
            </article>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ResumeBody({ t }: { t: Copy }) {
  return (
    <div className="text-ink">
      <header className="border-b-2 border-ink pb-5">
        <p className="font-serif text-4xl leading-tight">{t.hero.name}</p>
        <p className="mt-2 text-muted">{t.hero.nameAlt}</p>
        <p className="mt-3">{t.resume.role}</p>
        <p className="mt-3 text-sm text-muted">{t.resume.languages}</p>
        <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm">
          <span>{t.resume.location}</span>
          <a className="underline decoration-line underline-offset-4" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="underline decoration-line underline-offset-4" href={`tel:${profile.phoneTel}`}>
            {profile.phoneDisplay}
          </a>
          <a
            className="underline decoration-line underline-offset-4"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </p>
      </header>

      <ResumeSection title={t.resume.summaryTitle}>
        <p>{t.resume.summary}</p>
      </ResumeSection>

      <ResumeSection title={t.resume.educationTitle}>
        <ul className="space-y-5">
          {t.path.education.map((item) => (
            <li key={item.title}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="text-sm text-muted">{item.when}</p>
              </div>
              <p className="text-sm">{item.place}</p>
              <p className="mt-1 text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title={t.resume.awardTitle}>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-serif text-xl">
            {t.path.award.role} — {t.path.award.place}
          </h3>
          <p className="text-sm text-muted">{t.path.award.when}</p>
        </div>
        <p className="mt-1 text-muted">{t.path.award.detail}</p>
      </ResumeSection>

      <ResumeSection title={t.resume.experienceTitle}>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-serif text-xl">{t.path.experience.role}</h3>
          <p className="text-sm text-muted">{t.path.experience.when}</p>
        </div>
        <p className="text-sm">{t.path.experience.place}</p>
        <p className="mt-1 text-muted">{t.path.experience.detail}</p>
      </ResumeSection>

      <ResumeSection title={t.resume.skillsTitle}>
        <ul className="space-y-3">
          {t.skills.groups.map((group) => (
            <li key={group.title}>
              <span className="font-medium">{group.title}. </span>
              <span className="text-muted">{group.items}</span>
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title={t.resume.projectsTitle}>
        <ul className="space-y-4">
          <li>
            <h3 className="font-serif text-xl">{t.work.featuredTitle}</h3>
            <p className="mt-1 text-muted">{t.work.featuredBody}</p>
          </li>
          {t.projects.map((project, index) => (
            <li key={projectMedia[index]} className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <div>
                <h3 className="font-medium">{project.name}</h3>
                <p className="text-muted">{project.summary}</p>
              </div>
              <p className="shrink-0 text-sm text-muted">{project.stack}</p>
            </li>
          ))}
        </ul>
      </ResumeSection>
    </div>
  );
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8 border-t border-line pt-5">
      <h2 className="text-xs tracking-widest text-cinnabar">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
