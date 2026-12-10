import React, { useMemo, useRef, useState } from 'react';
import { Flip } from '../lib/gsap';
import { RESOURCES, ResourceItem } from '../data/schoolData';
import { useSmoothScroll } from '../components/SmoothScroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { TwoToneHeading } from '../components/TwoToneHeading';

const CATEGORIES = ['All', 'Forms', 'Syllabus', 'Calendar', 'Fee Structure', 'Circulars'] as const;

export const ResourcesPage: React.FC = () => {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>('All');
  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<ResourceItem | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RESOURCES.filter((item) => {
      const catMatch = activeCat === 'All' || item.category === activeCat;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCat, search]);

  const handleCategoryChange = (cat: (typeof CATEGORIES)[number]) => {
    if (!prefersReducedMotion && listRef.current) {
      flipStateRef.current = Flip.getState(listRef.current.querySelectorAll('.resource-row'));
    }
    setActiveCat(cat);
    window.requestAnimationFrame(() => {
      if (flipStateRef.current) {
        Flip.from(flipStateRef.current, {
          duration: 0.5,
          ease: 'power3.out',
          stagger: 0.04,
          onEnter: (els) =>
            Flip.from(Flip.getState(els), { duration: 0.4 }),
        });
        flipStateRef.current = null;
      }
    });
  };

  const openModal = (item: ResourceItem) => {
    setPreviewDoc(item);
    lockScroll('resource-modal');
  };

  const closeModal = () => {
    setPreviewDoc(null);
    unlockScroll('resource-modal');
  };

  const handleDownload = (item: ResourceItem) => {
    try {
      const blob = new Blob([item.content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${item.id}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // fallback to preview modal if blob download blocked
    }
    setDownloadedId(item.id);
    openModal(item);
    window.setTimeout(() => setDownloadedId(null), 3000);
  };

  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col md:flex-row md:items-end justify-between gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="Parent & School Downloads"
            line1="Resources"
            line2="& Circulars"
            as="h1"
            size="display-lg"
          />

          {/* Expanding Search Field on Focus */}
          <div
            className={`transition-all duration-300 ease-out w-full ${
              searchFocused ? 'md:w-96' : 'md:w-72'
            }`}
          >
            <label className="sr-only" htmlFor="res-search">
              Search documents
            </label>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-body-grey text-lg absolute left-3"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="res-search"
                type="search"
                value={search}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search forms, syllabus..."
                className="w-full border border-divider rounded-sm pl-10 pr-4 py-3 font-body text-body-md focus:border-navy focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-navy text-on-navy'
                      : 'border border-divider text-light-on-surface hover:border-navy'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Downloadable Documents List */}
          <div ref={listRef} className="border-t border-b border-divider divide-y divide-divider">
            {filtered.length === 0 ? (
              <div className="py-gutter-xl text-center">
                <p className="font-body text-body-lg text-body-grey">
                  No documents match &ldquo;{search}&rdquo; in {activeCat}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    handleCategoryChange('All');
                  }}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 border border-navy text-navy rounded-sm font-label text-label-md hover:bg-navy hover:text-on-navy cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filtered.map((item) => (
                <div
                  key={item.id}
                  data-flip-id={item.id}
                  className="resource-row py-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div>
                    <h2 className="font-title text-title-lg text-light-on-surface">{item.title}</h2>
                    <span className="font-mono text-mono-sm text-body-grey">
                      {item.updated} · {item.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    <button
                      type="button"
                      onClick={() => openModal(item)}
                      className="px-4 py-2.5 border border-divider rounded-sm font-label text-label-md text-navy hover:border-navy cursor-pointer"
                    >
                      View Summary
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(item)}
                      className="inline-flex items-center gap-2 bg-lime text-on-lime hover:bg-sky-blue px-4 py-2.5 rounded-sm font-label text-label-md cursor-pointer transition-colors"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        {downloadedId === item.id ? 'check' : 'download'}
                      </span>
                      <span>{downloadedId === item.id ? 'Downloaded' : 'Download'}</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-preview-title"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface border border-divider rounded-sm max-w-xl w-full p-gutter-xl shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-4 border-b border-divider pb-gutter-md">
              <div>
                <span className="font-mono text-mono-sm text-navy uppercase">{previewDoc.category}</span>
                <h2 id="doc-preview-title" className="font-title text-title-lg text-light-on-surface mt-1">
                  {previewDoc.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close document summary"
                className="w-9 h-9 border border-divider rounded-sm inline-flex items-center justify-center text-navy hover:border-navy cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <p className="font-body text-body-md text-body-grey">{previewDoc.summary}</p>
            <pre className="bg-light-surface-container-low border border-divider rounded-sm p-gutter-md font-mono text-mono-sm text-navy whitespace-pre-wrap overflow-x-auto">
              {previewDoc.content}
            </pre>
            <div className="flex justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2.5 border border-divider rounded-sm font-label text-label-md text-light-on-surface hover:border-navy cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleDownload(previewDoc)}
                className="inline-flex items-center gap-2 bg-lime text-on-lime hover:bg-sky-blue px-4 py-2.5 rounded-sm font-label text-label-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  download
                </span>
                <span>Download Copy</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
