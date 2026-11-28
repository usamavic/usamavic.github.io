"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Code2,
  Cpu,
  ExternalLink,
  Film,
  Globe,
  Layers,
  Palette,
  Plane,
  Sparkles,
} from "lucide-react";
import ProjectModal from "@/components/ProjectModal";
import {
  ENGINEERING_SYSTEMS,
  Locale,
  PORTFOLIO_PROJECTS,
  PROFILE_URLS,
  PortfolioProject,
  ProjectCategory,
  SERVICE_PACKAGES,
  SITE_COPY,
} from "@/data/portfolio";

type FilterKey = "all" | ProjectCategory;

const BUDGET_OPTIONS = [
  "$150 – $500",
  "$500 – $1,200",
  "$1,200 – $3,000",
  "$3,000+",
] as const;

const subscribeLocale = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  window.addEventListener("mo-locale-change", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("mo-locale-change", callback);
  };
};

const getLocaleSnapshot = (): Locale => {
  const params = new URLSearchParams(window.location.search);
  return params.get("lang") === "ar" ? "ar" : "en";
};

const getServerLocaleSnapshot = (): Locale => "en";

export default function PortfolioApp() {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  // Brief builder state
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICE_PACKAGES[0].id
  );
  const [budgetRange, setBudgetRange] = useState<string>(BUDGET_OPTIONS[0]);
  const [brandName, setBrandName] = useState<string>("");
  const [projectNotes, setProjectNotes] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  // Sync HTML dir/lang + document title with active locale
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.title = SITE_COPY.pageTitle[locale];
  }, [locale]);

  const toggleLocale = () => {
    const nextLocale: Locale = locale === "en" ? "ar" : "en";
    const url = new URL(window.location.href);
    if (nextLocale === "ar") {
      url.searchParams.set("lang", "ar");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event("mo-locale-change"));
  };

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const categoryCounts: Record<FilterKey, number> = useMemo(
    () => ({
      all: PORTFOLIO_PROJECTS.length,
      systems: PORTFOLIO_PROJECTS.filter((p) => p.category === "systems")
        .length,
      identity: PORTFOLIO_PROJECTS.filter((p) => p.category === "identity")
        .length,
      campaign: PORTFOLIO_PROJECTS.filter((p) => p.category === "campaign")
        .length,
      arabic: PORTFOLIO_PROJECTS.filter((p) => p.category === "arabic").length,
    }),
    []
  );

  const featuredShowcase = useMemo(() => {
    const ids = ["vexora-hq-sys", "joyn-platform-sys", "mrcs-juices"];
    return ids
      .map((id) => PORTFOLIO_PROJECTS.find((p) => p.id === id))
      .filter((p): p is PortfolioProject => Boolean(p));
  }, []);

  const selectedService =
    SERVICE_PACKAGES.find((s) => s.id === selectedServiceId) ??
    SERVICE_PACKAGES[0];

  const generatedBrief = useMemo(() => {
    const brandDisplay =
      brandName.trim() ||
      (locale === "ar" ? "[اسم المشروع / البراند]" : "[Brand / Project Name]");
    const notesDisplay =
      projectNotes.trim() ||
      (locale === "ar"
        ? "مطلوب عرض سعر وخطة تنفيذ مقترحة بناءً على الهوية والجمهور المستهدف."
        : "Looking for tailored scope, timeline, and creative direction.");

    if (locale === "ar") {
      return `مرحباً م. أسامة (@moehussieny)،\nأرغب في بدء مشروع جديد:\n• مسار الخدمة: ${selectedService.title.ar}\n• اسم المشروع / البراند: ${brandDisplay}\n• الميزانية المستهدفة: ${budgetRange}\n• التفاصيل والأهداف: ${notesDisplay}\n\nبانتظار تواصلك على Freelancer لمناقشة الخطوات الأولى.`;
    }

    return `Hello M. Osama (@moehussieny),\nI would like to initiate a new project:\n• Service Track: ${selectedService.title.en}\n• Brand / Project Name: ${brandDisplay}\n• Target Budget: ${budgetRange}\n• Goals & Notes: ${notesDisplay}\n\nLooking forward to kicking off on Freelancer.`;
  }, [locale, selectedService, brandName, budgetRange, projectNotes]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(generatedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback textarea copy if clipboard API restricted
      const el = document.createElement("textarea");
      el.value = generatedBrief;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const scrollToContactWithService = (serviceId: string, noteHint?: string) => {
    setSelectedServiceId(serviceId);
    if (noteHint) {
      setProjectNotes(noteHint);
    }
    const target = document.getElementById("contact");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleRequestSimilar = (project: PortfolioProject) => {
    setSelectedProject(null);
    const mappedService =
      project.category === "systems"
        ? "fullstack-ai"
        : project.category === "campaign"
          ? "posters-capcut"
          : "brand-identity";
    const hint =
      locale === "ar"
        ? `أريد مشروعاً بمستوى وجودة قريبة من "${project.title.ar}".`
        : `Interested in a similar creative direction and quality as "${project.title.en}".`;
    scrollToContactWithService(mappedService, hint);
  };

  const filterOrder: FilterKey[] = [
    "all",
    "systems",
    "identity",
    "campaign",
    "arabic",
  ];

  return (
    <div className="relative min-h-screen bg-[#0A0B0E] text-[#F6F4EE]">
      {/* Subtle Top Radial Glow + Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[560px] bg-grid-architectural opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 start-1/2 z-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#D4AF6A]/[0.08] blur-[140px]"
      />

      {/* Sticky Executive Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0A0B0E]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-3 text-sm font-semibold tracking-tight text-[#F6F4EE]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF6A]/45 bg-[#D4AF6A]/10 font-mono text-xs font-bold tracking-widest text-[#D4AF6A]">
              {SITE_COPY.brandMonogram}
            </span>
            <div className="leading-tight">
              <div className="font-semibold">{SITE_COPY.fullName[locale]}</div>
              <div
                dir="ltr"
                className="text-[11px] font-normal text-[#9AA0AE] rtl:text-right"
              >
                {SITE_COPY.handle}
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-[#C7C9D3] md:flex">
            <a href="#engineering" className="transition hover:text-[#D4AF6A]">
              {SITE_COPY.nav.engineering[locale]}
            </a>
            <a href="#work" className="transition hover:text-[#D4AF6A]">
              {SITE_COPY.nav.work[locale]}
            </a>
            <a href="#services" className="transition hover:text-[#D4AF6A]">
              {SITE_COPY.nav.services[locale]}
            </a>
            <a href="#about" className="transition hover:text-[#D4AF6A]">
              {SITE_COPY.nav.about[locale]}
            </a>
            <a href="#contact" className="transition hover:text-[#D4AF6A]">
              {SITE_COPY.nav.contact[locale]}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLocale}
              data-testid="locale-toggle"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#F6F4EE] transition hover:border-[#D4AF6A]/60 hover:bg-[#D4AF6A]/10"
            >
              <Globe className="h-3.5 w-3.5 text-[#D4AF6A]" />
              <span>{locale === "en" ? "عربي" : "EN"}</span>
            </button>

            <a
              href={PROFILE_URLS.freelancer}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#D4AF6A] px-4 py-2 text-xs font-semibold text-[#0A0B0E] transition hover:bg-[#E6C98E] sm:inline-flex"
            >
              <span>{SITE_COPY.nav.hireCta[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Metrics */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/35 bg-[#D4AF6A]/10 px-3.5 py-1.5 text-xs font-medium text-[#E6C98E]">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
                <span>{SITE_COPY.hero.badge[locale]}</span>
              </div>

              <h1 className="mt-6 text-4xl leading-[1.12] font-semibold tracking-tight text-[#F6F4EE] sm:text-5xl lg:text-[3.5rem]">
                {SITE_COPY.hero.headlinePrefix[locale]}{" "}
                <span className="font-display-serif text-[1.12em] font-normal italic text-[#D4AF6A]">
                  {SITE_COPY.hero.headlineSerif[locale]}
                </span>{" "}
                <span className="block sm:inline">
                  {SITE_COPY.hero.headlineSuffix[locale]}
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B6BAC5] sm:text-lg">
                {SITE_COPY.hero.subheadline[locale]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#engineering"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF6A] px-6 py-3.5 text-sm font-semibold text-[#0A0B0E] transition hover:bg-[#E6C98E]"
                >
                  <span>{SITE_COPY.hero.primaryCta[locale]}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#F6F4EE] transition hover:border-[#D4AF6A]/60 hover:bg-white/[0.08]"
                >
                  <span>{SITE_COPY.hero.secondaryCta[locale]}</span>
                </a>
              </div>

              {/* Credibility Metrics Strip */}
              <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-7 sm:grid-cols-4">
                {SITE_COPY.stats.map((stat) => (
                  <div
                    key={stat.value}
                    className="rounded-xl border border-white/[0.06] bg-[#111318]/80 px-3.5 py-3"
                  >
                    <div className="text-xl font-bold tracking-tight text-[#D4AF6A] sm:text-2xl">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs leading-snug text-[#9AA0AE]">
                      {stat.label[locale]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive 3-Card Bento Showcase */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/10 bg-[#111318]/90 p-4 shadow-2xl sm:p-5">
                <div className="mb-3.5 flex items-center justify-between gap-3 px-1">
                  <span className="text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
                    {SITE_COPY.hero.bentoTitle[locale]}
                  </span>
                  <span className="text-xs text-[#9AA0AE]">
                    {SITE_COPY.hero.bentoHint[locale]}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Large Spotlight Card (Mr C's Juices) */}
                  {featuredShowcase[0] && (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(featuredShowcase[0])}
                      className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A0B0E] text-start transition hover:border-[#D4AF6A]/60 sm:col-span-2"
                    >
                      <div className="aspect-[21/10] w-full overflow-hidden bg-[#0D1015]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={featuredShowcase[0].coverImage}
                          alt={featuredShowcase[0].title[locale]}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#141720] px-4 py-3">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-[#F6F4EE]">
                            {featuredShowcase[0].title[locale]}
                          </div>
                          <div className="truncate text-xs text-[#9AA0AE]">
                            {featuredShowcase[0].subtitle[locale]}
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 px-2.5 py-1 text-[11px] font-medium text-[#D4AF6A]">
                          <Layers className="h-3 w-3" />
                          {featuredShowcase[0].gallery.length}
                        </span>
                      </div>
                    </button>
                  )}

                  {/* Secondary Two Spotlight Cards (Printedly & NODJY) */}
                  {featuredShowcase.slice(1, 3).map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A0B0E] text-start transition hover:border-[#D4AF6A]/60"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#0D1015]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={proj.coverImage}
                          alt={proj.title[locale]}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="border-t border-white/10 bg-[#141720] px-3.5 py-2.5">
                        <div className="truncate text-sm font-semibold text-[#F6F4EE]">
                          {proj.title[locale]}
                        </div>
                        <div className="truncate text-[11px] text-[#9AA0AE]">
                          {proj.clientRegion[locale]}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FULL-STACK AI & ENGINEERING SYSTEMS (Elevated First) */}
        <section
          id="engineering"
          className="border-t border-white/[0.08] bg-[#0D0F14]/70 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                {SITE_COPY.engineeringSection.kicker[locale]}
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F6F4EE] sm:text-4xl">
                {SITE_COPY.engineeringSection.title[locale]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#9AA0AE]">
                {SITE_COPY.engineeringSection.subtitle[locale]}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {ENGINEERING_SYSTEMS.map((sys) => {
                const IconComp =
                  sys.id === "vexora-hq"
                    ? Cpu
                    : sys.id === "joyn-platform"
                      ? Layers
                      : sys.id === "rostr-opscontrol360"
                        ? Plane
                        : Code2;
                const linkedProject = PORTFOLIO_PROJECTS.find(
                  (p) => p.id === sys.projectId
                );
                return (
                  <article
                    key={sys.id}
                    onClick={() =>
                      linkedProject && setSelectedProject(linkedProject)
                    }
                    onKeyDown={(e) => {
                      if (
                        linkedProject &&
                        (e.key === "Enter" || e.key === " ")
                      ) {
                        e.preventDefault();
                        setSelectedProject(linkedProject);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={sys.title[locale]}
                    className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111318] transition duration-300 hover:-translate-y-1 hover:border-[#D4AF6A]/60 hover:shadow-[0_18px_45px_rgba(0,0,0,0.45)] focus:outline-none focus:ring-2 focus:ring-[#D4AF6A]"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#08090C]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={sys.image}
                          alt={sys.title[locale]}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-4 top-3 flex items-center justify-between gap-3">
                          <span className="rounded-full border border-[#D4AF6A]/45 bg-black/75 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-[#D4AF6A] backdrop-blur">
                            {sys.codename}
                          </span>
                          <span className="rounded-full border border-emerald-400/35 bg-black/75 px-3 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur">
                            {sys.status[locale]}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 pb-0">
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-[#D4AF6A]">
                            <IconComp className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-[#F6F4EE] transition group-hover:text-[#D4AF6A]">
                              {sys.title[locale]}
                            </h3>
                            <div className="mt-1 text-xs font-medium text-[#D4AF6A]">
                              {sys.role[locale]}
                            </div>
                          </div>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-[#A7ACB8]">
                          {sys.summary[locale]}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                          {sys.highlights[locale].map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#D7D4CB]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF6A]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="m-6 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {sys.stack.map((tech) => (
                          <span
                            key={tech}
                            dir="ltr"
                            className="rounded-md border border-white/10 bg-[#161922] px-2.5 py-1 font-mono text-[11px] text-[#C7C9D3]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF6A]">
                        <span>{SITE_COPY.workSection.inspectLabel[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SELECTED BRAND WORK GALLERY */}
        <section
          id="work"
          className="border-t border-white/[0.08] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="text-xs font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                  {SITE_COPY.workSection.kicker[locale]}
                </div>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F6F4EE] sm:text-4xl">
                  {SITE_COPY.workSection.title[locale]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#9AA0AE]">
                  {SITE_COPY.workSection.subtitle[locale]}
                </p>
              </div>

              {/* Category Filter Pills */}
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Portfolio categories"
              >
                {filterOrder.map((key) => {
                  const isActive = activeFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveFilter(key)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                        isActive
                          ? "border-[#D4AF6A] bg-[#D4AF6A] text-[#0A0B0E]"
                          : "border-white/10 bg-[#161922] text-[#C7C9D3] hover:border-[#D4AF6A]/45 hover:text-[#F6F4EE]"
                      }`}
                    >
                      <span>{SITE_COPY.workSection.filters[key][locale]}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                          isActive
                            ? "bg-[#0A0B0E]/15 text-[#0A0B0E]"
                            : "bg-white/10 text-[#9AA0AE]"
                        }`}
                      >
                        {categoryCounts[key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 8-Project Responsive Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={project.title[locale]}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111318] transition duration-300 hover:-translate-y-1 hover:border-[#D4AF6A]/60 hover:shadow-[0_18px_45px_rgba(0,0,0,0.45)] focus:outline-none focus:ring-2 focus:ring-[#D4AF6A]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090C]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.coverImage}
                      alt={project.title[locale]}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80" />

                    {/* Top Right Badges */}
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      {project.entryTag ? (
                        <span className="rounded-full border border-[#D4AF6A]/50 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-[#E6C98E] backdrop-blur">
                          {project.entryTag[locale]}
                        </span>
                      ) : (
                        <span />
                      )}

                      {project.gallery.length > 1 && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                          <Layers className="h-3 w-3 text-[#D4AF6A]" />
                          {project.gallery.length}{" "}
                          {SITE_COPY.workSection.slidesLabel[locale]}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="text-[11px] font-medium tracking-wider text-[#D4AF6A] uppercase">
                        {project.clientRegion[locale]}
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold text-[#F6F4EE] transition group-hover:text-[#D4AF6A]">
                        {project.title[locale]}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9AA0AE]">
                        {project.summary[locale]}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                      <div className="flex items-center gap-1.5">
                        {project.palette.map((swatch) => (
                          <span
                            key={swatch.hex}
                            title={`${swatch.name} (${swatch.hex})`}
                            className="h-3.5 w-3.5 rounded-full border border-white/25"
                            style={{ backgroundColor: swatch.hex }}
                          />
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF6A]">
                        <span>{SITE_COPY.workSection.inspectLabel[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* STUDIO SERVICES */}
        <section
          id="services"
          className="border-t border-white/[0.08] bg-[#0D0F14]/70 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                {SITE_COPY.servicesSection.kicker[locale]}
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F6F4EE] sm:text-4xl">
                {SITE_COPY.servicesSection.title[locale]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#9AA0AE]">
                {SITE_COPY.servicesSection.subtitle[locale]}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {SERVICE_PACKAGES.map((pkg) => {
                const SvcIcon =
                  pkg.id === "fullstack-ai"
                    ? Cpu
                    : pkg.id === "brand-identity"
                      ? Palette
                      : Film;
                return (
                  <div
                    key={pkg.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                      pkg.featured
                        ? "border-[#D4AF6A]/45 bg-gradient-to-b from-[#171A24] to-[#111318]"
                        : "border-white/10 bg-[#111318] hover:border-white/20"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-[#D4AF6A]">
                          <SvcIcon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#C7C9D3]">
                          {pkg.turnaround[locale]}
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-semibold text-[#F6F4EE]">
                        {pkg.title[locale]}
                      </h3>
                      <div className="mt-2 font-mono text-2xl font-bold text-[#D4AF6A]">
                        {pkg.priceRange}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#A7ACB8]">
                        {pkg.description[locale]}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4">
                        {pkg.deliverables[locale].map((deliv) => (
                          <li
                            key={deliv}
                            className="flex items-start gap-2.5 text-sm text-[#E8E6DF]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToContactWithService(pkg.id)}
                      className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        pkg.featured
                          ? "bg-[#D4AF6A] text-[#0A0B0E] hover:bg-[#E6C98E]"
                          : "border border-white/15 bg-white/[0.05] text-[#F6F4EE] hover:border-[#D4AF6A]/60 hover:bg-[#D4AF6A]/15"
                      }`}
                    >
                      <span>{SITE_COPY.servicesSection.inquireBtn[locale]}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXECUTIVE ABOUT SECTION */}
        <section
          id="about"
          className="border-t border-white/[0.08] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="text-xs font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                  {SITE_COPY.aboutSection.kicker[locale]}
                </div>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F6F4EE] sm:text-4xl">
                  {SITE_COPY.aboutSection.title[locale]}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#C7C9D3]">
                  {SITE_COPY.aboutSection.body1[locale]}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#A7ACB8]">
                  {SITE_COPY.aboutSection.body2[locale]}
                </p>
              </div>

              <div className="space-y-4 lg:col-span-5">
                {SITE_COPY.aboutSection.highlights.map((item) => (
                  <div
                    key={item.title.en}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#111318] p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-[#D4AF6A]">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#F6F4EE]">
                        {item.title[locale]}
                      </h3>
                      <p className="mt-1 text-sm text-[#9AA0AE]">
                        {item.detail[locale]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PROJECT BRIEF BUILDER & CONTACT */}
        <section
          id="contact"
          className="border-t border-white/[0.08] bg-[#0D0F14]/85 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                {SITE_COPY.contactSection.kicker[locale]}
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F6F4EE] sm:text-4xl">
                {SITE_COPY.contactSection.title[locale]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#9AA0AE]">
                {SITE_COPY.contactSection.subtitle[locale]}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Form Controls */}
              <div className="space-y-5 rounded-2xl border border-white/10 bg-[#111318] p-6 lg:col-span-6">
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
                    {SITE_COPY.contactSection.serviceLabel[locale]}
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {SERVICE_PACKAGES.map((pkg) => {
                      const active = pkg.id === selectedServiceId;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedServiceId(pkg.id)}
                          className={`rounded-xl border px-3 py-2.5 text-start text-xs font-medium transition ${
                            active
                              ? "border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#F6F4EE]"
                              : "border-white/10 bg-[#161922] text-[#A7ACB8] hover:border-white/25"
                          }`}
                        >
                          {pkg.title[locale]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider text-[#9AA0AE] uppercase">
                    {SITE_COPY.contactSection.budgetLabel[locale]}
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {BUDGET_OPTIONS.map((b) => {
                      const active = b === budgetRange;
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudgetRange(b)}
                          className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                            active
                              ? "border-[#D4AF6A] bg-[#D4AF6A] font-semibold text-[#0A0B0E]"
                              : "border-white/10 bg-[#161922] text-[#C7C9D3] hover:border-[#D4AF6A]/45"
                          }`}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-brand-name"
                    className="block text-xs font-semibold tracking-wider text-[#9AA0AE] uppercase"
                  >
                    {SITE_COPY.contactSection.brandLabel[locale]}
                  </label>
                  <input
                    id="brief-brand-name"
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder={SITE_COPY.contactSection.brandPlaceholder[locale]}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#0A0B0E] px-4 py-3 text-sm text-[#F6F4EE] placeholder-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-notes"
                    className="block text-xs font-semibold tracking-wider text-[#9AA0AE] uppercase"
                  >
                    {SITE_COPY.contactSection.notesLabel[locale]}
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder={SITE_COPY.contactSection.notesPlaceholder[locale]}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#0A0B0E] px-4 py-3 text-sm text-[#F6F4EE] placeholder-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Live Brief Output + Action */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF6A]/35 bg-[#111318] p-6 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
                      {SITE_COPY.contactSection.previewLabel[locale]}
                    </span>
                    <span className="font-mono text-[11px] text-[#9AA0AE]">
                      {PROFILE_URLS.freelancer.replace("https://www.", "")}
                    </span>
                  </div>

                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#0A0B0E] p-4 font-sans text-sm leading-relaxed text-[#E8E6DF]">
                    {generatedBrief}
                  </pre>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-sm font-semibold text-[#F6F4EE] transition hover:border-[#D4AF6A]/60 hover:bg-white/[0.1]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        <span>{SITE_COPY.contactSection.copiedBtn[locale]}</span>
                      </>
                    ) : (
                      <>
                        <ClipboardCopy className="h-4 w-4 text-[#D4AF6A]" />
                        <span>{SITE_COPY.contactSection.copyBtn[locale]}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PROFILE_URLS.freelancer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#D4AF6A] px-4 py-3.5 text-sm font-semibold text-[#0A0B0E] transition hover:bg-[#E6C98E]"
                  >
                    <span>
                      {SITE_COPY.contactSection.openFreelancerBtn[locale]}
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#08090C] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-[#9AA0AE] sm:flex-row sm:px-6 sm:text-start lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 font-mono text-[11px] font-bold text-[#D4AF6A]">
              {SITE_COPY.brandMonogram}
            </span>
            <span className="text-[#D7D4CB]">{SITE_COPY.footer.rights[locale]}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>{SITE_COPY.footer.note[locale]}</span>
            <a
              href={PROFILE_URLS.freelancer}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#D4AF6A] hover:underline"
            >
              freelancer.com/u/moehussieny
            </a>
          </div>
        </div>
      </footer>

      {/* CASE STUDY MODAL */}
      <ProjectModal
        key={selectedProject?.id ?? "none"}
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
