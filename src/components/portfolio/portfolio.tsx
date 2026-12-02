import { useEffect, useState, type FormEvent, type PointerEvent, type ReactNode } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { profile, projectMedia } from "@/content/copy";
import { useI18n } from "@/components/portfolio/language";
import { ResumeDialog } from "@/components/portfolio/resume-dialog";
import { RobotStage } from "@/components/portfolio/robot-stage";
import { SkillLab } from "@/components/portfolio/skill-lab";

const NAV = [
  { href: "#about", key: "about" },
  { href: "#lab", key: "practice" },
  { href: "#path", key: "path" },
  { href: "#work", key: "work" },
  { href: "#contact", key: "contact" },
] as const;

export function Portfolio() {
  const { t } = useI18n();
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#resume") setResumeOpen(true);
  }, []);

  function setResume(open: boolean) {
    setResumeOpen(open);
    const url = new URL(window.location.href);
    if (open) url.hash = "resume";
    else url.hash = "";
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-on-ink"
      >
        {t.skip}
      </a>
      <Nav onOpenResume={() => setResume(true)} />
      <main id="content">
        <Hero onOpenResume={() => setResume(true)} />
        <About />
        <Skills />
        <Path />
        <Work />
        <Contact />
      </main>
      <Footer />
      <ResumeDialog open={resumeOpen} onOpenChange={setResume} />
    </div>
  );
}

function Nav({ onOpenResume }: { onOpenResume: () => void }) {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <a href="#top" className="font-serif text-lg text-ink">
          Usman Khan
        </a>
        <nav className="ml-6 hidden items-center gap-4 xl:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-ink hover:text-cinnabar">
              {t.nav[item.key]}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex h-11 items-center border border-line">
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`h-11 px-3 text-sm ${lang === "en" ? "bg-ink text-on-ink" : "text-ink"}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("zh")}
              aria-pressed={lang === "zh"}
              className={`h-11 px-3 text-sm ${lang === "zh" ? "bg-ink text-on-ink" : "text-ink"}`}
            >
              中文
            </button>
          </div>
          <button
            type="button"
            onClick={onOpenResume}
            className="h-11 bg-cinnabar px-3 text-sm text-on-cinnabar sm:px-4"
          >
            {t.nav.resume}
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line xl:hidden"
            aria-expanded={open}
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-line bg-paper px-4 py-2 xl:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-lg text-ink"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const { t } = useI18n();

  function onMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <section id="top" onPointerMove={onMove} className="spotlight border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:py-20">
        <div className="enter">
          <p className="text-xs tracking-widest text-cinnabar">{t.hero.kicker}</p>
          <h1 className="mt-4 text-4xl leading-none sm:text-6xl">{t.hero.name}</h1>
          <p className="mt-3 text-lg text-muted">{t.hero.nameAlt}</p>
          <p className="mt-5 text-xl">{t.hero.role}</p>
          <p className="mt-2 text-sm text-muted">
            English · 中文 · <bdi>اردو</bdi> · <bdi>پښتو</bdi>
          </p>
          <p className="mt-5 max-w-xl text-muted">{t.hero.lede}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="h-11 bg-cinnabar px-5 text-sm text-on-cinnabar"
            >
              {t.hero.resume}
            </button>
            <a
              href="#work"
              className="inline-flex h-11 items-center border border-line px-5 text-sm text-ink"
            >
              {t.hero.work}
            </a>
          </div>
        </div>
        <figure className="relative">
          <RobotStage
            title={t.hero.robotTitle}
            enableLabel={t.hero.enableRobot}
            releaseLabel={t.hero.releaseRobot}
          />
          <figcaption className="pointer-events-none absolute top-4 left-4 z-10 max-w-xs border border-line bg-paper/85 px-3 py-2 text-sm text-ink backdrop-blur">
            {t.hero.robotHint}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
            <img
              src="/media/portrait.jpg"
              alt={t.about.portraitAlt}
              className="aspect-[4/3] w-full border border-line object-cover"
            />
            <div className="space-y-5">
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {t.facts.map((fact) => (
              <li key={fact.label} className="bg-paper px-4 py-5">
                <p className="font-serif text-3xl">{fact.value}</p>
                <p className="mt-1 text-sm text-muted">{fact.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  const { t } = useI18n();
  return (
    <section id="lab" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} intro={t.skills.intro} />
          <SkillLab />
        </Reveal>
      </div>
    </section>
  );
}

function Path() {
  const { t } = useI18n();
  return (
    <section id="path" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow={t.path.eyebrow} title={t.path.title} />
          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="font-serif text-2xl">{t.path.educationTitle}</h3>
              <ol className="mt-6 border-l border-line">
                {t.path.education.map((item) => (
                  <li key={item.title} className="relative pb-8 pl-6 last:pb-0">
                    <span className="absolute top-1.5 -left-1 h-2 w-2 bg-cinnabar" />
                    <p className="text-sm text-muted">{item.when}</p>
                    <h4 className="mt-1 font-serif text-xl">{item.title}</h4>
                    <p className="text-sm">{item.place}</p>
                    <p className="mt-2 text-muted">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-6">
              <article className="border border-line p-6">
                <p className="text-xs tracking-widest text-cinnabar">{t.path.experienceTitle}</p>
                <h3 className="mt-3 font-serif text-2xl">{t.path.experience.role}</h3>
                <p className="mt-2 text-sm text-muted">
                  {t.path.experience.place} · {t.path.experience.when}
                </p>
                <p className="mt-4">{t.path.experience.detail}</p>
              </article>
              <article className="border-t-2 border-cinnabar bg-ink p-6 text-on-ink">
                <p className="text-xs tracking-widest">{t.path.awardTitle}</p>
                <h3 className="mt-3 font-serif text-2xl">
                  {t.path.award.role}
                  <span className="text-on-ink"> — {t.path.award.place}</span>
                </h3>
                <p className="mt-2 text-sm text-on-ink/80">{t.path.award.when}</p>
                <p className="mt-4 text-on-ink/90">{t.path.award.detail}</p>
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Work() {
  const { t } = useI18n();
  return (
    <section id="work" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow={t.work.eyebrow} title={t.work.title} />
          <article className="mt-10 border-t-2 border-cinnabar bg-ink p-6 text-on-ink sm:p-10">
            <p className="text-xs tracking-widest">{t.work.featuredKicker}</p>
            <h3 className="mt-3 font-serif text-4xl">{t.work.featuredTitle}</h3>
            <p className="mt-4 max-w-2xl text-on-ink/90">{t.work.featuredBody}</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {t.work.languages.map((language) => (
                <li key={language} className="border border-on-ink/30 px-4 py-2 text-sm">
                  <bdi>{language}</bdi>
                </li>
              ))}
            </ul>
          </article>
          <div className="mt-14">
            <h3 className="font-serif text-2xl">{t.work.earlierTitle}</h3>
            <p className="mt-3 max-w-2xl text-muted">{t.work.earlierIntro}</p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {t.projects.map((project, index) => (
                <li key={projectMedia[index]} className="border border-line bg-paper">
                  <img
                    src={projectMedia[index]}
                    alt={project.name}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5">
                    <h4 className="font-serif text-xl">{project.name}</h4>
                    <p className="mt-2 text-sm text-muted">{project.summary}</p>
                    <p className="mt-4 text-xs text-cinnabar">{project.stack}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useI18n();
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.contact.badEmail);
      setNote("");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`${t.contact.subjectPrefix} ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`.slice(0, 1800));
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setNote(t.contact.sentNote);
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} intro={t.contact.intro} />
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-muted">{t.contact.locationLabel}</dt>
              <dd className="mt-1">{t.contact.location}</dd>
            </div>
            <div>
              <dt className="text-muted">{t.contact.emailLabel}</dt>
              <dd className="mt-1 break-all">
                <a className="underline decoration-line underline-offset-4" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">{t.contact.phoneLabel}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                <a
                  className="inline-flex h-11 items-center bg-cinnabar px-4 text-sm text-on-cinnabar"
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.contact.whatsappLabel}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(profile.wechat).then(
                      () => setCopied(true),
                      () => setCopied(false),
                    );
                  }}
                  className="inline-flex h-11 items-center gap-2 border border-line px-4 text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {copied ? t.contact.copied : `${t.contact.wechatLabel} · ${profile.phoneDisplay}`}
                </button>
              </dd>
            </div>
            <div>
              <dt className="text-muted">{t.contact.linkedinLabel}</dt>
              <dd className="mt-1">
                <a
                  className="underline decoration-line underline-offset-4"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  muhammad-usman-khan
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
        <Reveal>
          <form onSubmit={onSubmit} className="border border-line p-6" noValidate>
            <label className="block text-sm" htmlFor="contact-name">
              {t.contact.name}
              <input
                id="contact-name"
                name="name"
                required
                autoComplete="name"
                className="mt-2 h-11 w-full border border-line bg-paper-2 px-3 text-ink"
              />
            </label>
            <label className="mt-4 block text-sm" htmlFor="contact-email">
              {t.contact.email}
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-2 h-11 w-full border border-line bg-paper-2 px-3 text-ink"
              />
            </label>
            <label className="mt-4 block text-sm" htmlFor="contact-message">
              {t.contact.message}
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                className="mt-2 w-full resize-y border border-line bg-paper-2 px-3 py-3 text-ink"
              />
            </label>
            {error ? (
              <p className="mt-3 text-sm text-cinnabar" role="alert">
                {error}
              </p>
            ) : null}
            {note ? <p className="mt-3 text-sm text-muted">{note}</p> : null}
            <button type="submit" className="mt-6 h-11 bg-ink px-5 text-sm text-on-ink">
              {t.contact.send}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-serif text-lg">Muhammad Usman Khan</p>
        <p className="text-sm text-muted">{t.footer}</p>
      </div>
    </footer>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs tracking-widest text-cinnabar">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-muted">{intro}</p> : null}
    </div>
  );
}

function Reveal({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false);
  const [node, setNode] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);

  return (
    <div
      ref={setNode}
      className={`reveal transition duration-200 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
    >
      {children}
    </div>
  );
}
