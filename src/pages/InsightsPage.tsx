import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flip } from '../lib/gsap';
import { INSIGHT_ARTICLES } from '../data/schoolData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { Button } from '../components/Button';

const INSIGHT_CATEGORIES = ['All', 'Science Fair', 'Cultural', 'Wellbeing', 'Safety'] as const;

export const InsightsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof INSIGHT_CATEGORIES)[number]>('All');
  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [featured, ...rest] = INSIGHT_ARTICLES;

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rest.filter((article) => {
      const catMatch = activeCategory === 'All' || article.category === activeCategory;
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCategory, search, rest]);

  const handleCategorySelect = (cat: (typeof INSIGHT_CATEGORIES)[number]) => {
    if (!prefersReducedMotion && gridRef.current) {
      flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll('.insight-card'));
    }
    setActiveCategory(cat);
    window.requestAnimationFrame(() => {
      if (flipStateRef.current) {
        Flip.from(flipStateRef.current, {
          duration: 0.5,
          ease: 'power3.out',
          stagger: 0.06,
        });
        flipStateRef.current = null;
      }
    });
  };

  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col md:flex-row md:items-end justify-between gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="News & Events"
            line1="Insights"
            line2="& Campus Stories"
            as="h1"
            size="display-lg"
          />

          {/* Expanding Search Field on Focus */}
          <div
            className={`transition-all duration-300 ease-out w-full ${
              searchFocused ? 'md:w-96' : 'md:w-72'
            }`}
          >
            <label className="sr-only" htmlFor="insights-search">
              Search stories
            </label>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-body-grey text-lg absolute left-3"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="insights-search"
                type="search"
                value={search}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search campus stories..."
                className="w-full border border-divider rounded-sm pl-10 pr-4 py-3 font-body text-body-md focus:border-navy focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Large Article Card */}
      <section className="py-section-md border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center border border-divider rounded-sm p-gutter-lg bg-light-surface-container-low">
            <div className="lg:col-span-7">
              <RevealImage
                src={featured.img}
                alt={featured.imgAlt}
                immediate
                className="w-full h-[300px] lg:h-[420px] rounded-sm"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-navy uppercase">
                {featured.date} · {featured.category}
              </span>
              <h2 className="font-display text-display-md text-light-on-surface">{featured.title}</h2>
              <p className="font-body text-body-lg text-body-grey">{featured.excerpt}</p>
              <div>
                <Button to={`/insights/${featured.slug}`} variant="primary">
                  Read More
                </Button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Filterable Cards Grid with GSAP Flip + Lift Hover */}
      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {INSIGHT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategorySelect(cat)}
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

          {filteredArticles.length === 0 ? (
            <div className="py-gutter-xl border-t border-b border-divider text-center">
              <p className="font-body text-body-lg text-body-grey">
                No stories match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  handleCategorySelect('All');
                }}
                className="mt-4 px-4 py-2 border border-navy text-navy rounded-sm font-label text-label-md hover:bg-navy hover:text-on-navy cursor-pointer"
              >
                Show All Stories
              </button>
            </div>
          ) : (
            <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  data-flip-id={article.slug}
                  className="insight-card group border border-divider rounded-sm overflow-hidden flex flex-col bg-light-surface transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg"
                >
                  <div className="h-56 overflow-hidden bg-navy">
                    <img
                      src={article.img}
                      alt={article.imgAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-3 flex-1 justify-between">
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-mono-sm text-body-grey">
                        {article.date} · {article.category}
                      </span>
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {article.title}
                      </h3>
                      <p className="font-body text-body-md text-body-grey">{article.excerpt}</p>
                    </div>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 font-label text-label-md text-navy mt-2 group/link"
                    >
                      <span
                        className="material-symbols-outlined text-base transition-transform duration-250 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                      <span className="group-hover/link:underline">Read More</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
