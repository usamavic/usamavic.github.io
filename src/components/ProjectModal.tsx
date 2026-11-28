"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { Locale, PortfolioProject, SITE_COPY } from "@/data/portfolio";

interface ProjectModalProps {
  project: PortfolioProject | null;
  locale: Locale;
  onClose: () => void;
  onRequestSimilar: (project: PortfolioProject) => void;
}

export default function ProjectModal({
  project,
  locale,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && project.gallery.length > 1) {
        setSlideIndex((prev) => (prev + 1) % project.gallery.length);
      } else if (e.key === "ArrowLeft" && project.gallery.length > 1) {
        setSlideIndex(
          (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeSlide = project.gallery[slideIndex] ?? project.gallery[0];
  const hasMultipleSlides = project.gallery.length > 1;
  const copy = SITE_COPY.modal;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title[locale]}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111318] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#0D0F14] px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              <span>{project.clientRegion[locale]}</span>
              {project.entryTag && (
                <span className="rounded-full border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 px-2.5 py-0.5 text-[11px]">
                  {project.entryTag[locale]}
                </span>
              )}
            </div>
            <h3 className="mt-1 truncate text-lg font-semibold text-[#F6F4EE] sm:text-xl">
              {project.title[locale]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close[locale]}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#F6F4EE] transition hover:border-[#D4AF6A]/60 hover:bg-[#D4AF6A]/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Left / Main Visual Gallery Stage */}
          <div className="flex flex-col justify-between border-b border-white/10 bg-[#07080B] p-4 sm:p-6 lg:col-span-7 lg:border-e lg:border-b-0">
            <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0A0B0E] p-2 sm:min-h-[420px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeSlide.src}
                alt={activeSlide.caption[locale]}
                className="max-h-[58vh] w-full rounded-lg object-contain"
              />

              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    aria-label={copy.prev[locale]}
                    onClick={() =>
                      setSlideIndex(
                        (prev) =>
                          (prev - 1 + project.gallery.length) %
                          project.gallery.length
                      )
                    }
                    className="absolute start-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur transition hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
                  >
                    <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    aria-label={copy.next[locale]}
                    onClick={() =>
                      setSlideIndex(
                        (prev) => (prev + 1) % project.gallery.length
                      )
                    }
                    className="absolute end-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur transition hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
                  >
                    <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>

            {/* Active Caption + Slide Counter */}
            <div className="mt-3 flex items-center justify-between gap-3 text-xs text-[#9AA0AE]">
              <p className="truncate text-[#D7D4CB]">
                {activeSlide.caption[locale]}
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#F6F4EE]">
                <Layers className="h-3 w-3 text-[#D4AF6A]" />
                {slideIndex + 1} / {project.gallery.length}
              </span>
            </div>

            {/* Thumbnail Strip */}
            {hasMultipleSlides && (
              <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
                {project.gallery.map((slide, idx) => {
                  const isActive = idx === slideIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`group relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                        isActive
                          ? "border-[#D4AF6A] ring-2 ring-[#D4AF6A]/40"
                          : "border-white/10 opacity-65 hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={slide.src}
                        alt={slide.caption[locale]}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Case Study Details */}
          <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="text-sm leading-relaxed text-[#D7D4CB]">
                  {project.summary[locale]}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#161922] p-4">
                <h4 className="text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
                  {copy.challengeTitle[locale]}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#C5C8D1]">
                  {project.challenge[locale]}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wider text-[#9AA0AE] uppercase">
                  {copy.deliverablesTitle[locale]}
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.deliverables[locale].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#E8E6DF]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wider text-[#9AA0AE] uppercase">
                  {copy.paletteTitle[locale]}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {project.palette.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#161922] px-2.5 py-1.5"
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/20"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="leading-tight">
                        <div className="font-mono text-[11px] font-semibold text-[#F6F4EE]">
                          {swatch.hex}
                        </div>
                        <div className="text-[10px] text-[#9AA0AE]">
                          {swatch.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer CTAs */}
            <div className="mt-7 flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => onRequestSimilar(project)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#D4AF6A] px-4 py-3 text-sm font-semibold text-[#0A0B0E] transition hover:bg-[#E6C98E]"
              >
                <span>{copy.requestSimilar[locale]}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-[#F6F4EE] transition hover:border-[#D4AF6A]/60 hover:bg-white/10"
                >
                  <ExternalLink className="h-4 w-4 text-[#D4AF6A]" />
                  <span>{copy.viewLive[locale]}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
