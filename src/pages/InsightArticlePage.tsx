import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { INSIGHT_ARTICLES } from '../data/schoolData';
import { RevealImage } from '../components/RevealImage';
import { ScrollFillText } from '../components/ScrollFillText';

export const InsightArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug) || INSIGHT_ARTICLES[0];
  const related = INSIGHT_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <main className="min-h-screen">
      <article className="pt-section-md lg:pt-section-lg pb-section-md lg:pb-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="max-w-4xl mb-gutter-xl">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 font-label text-label-sm uppercase text-navy mb-gutter-md hover:underline"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Insights</span>
            </Link>
            <h1 className="font-display text-display-lg text-light-on-surface text-balance">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-gutter-md mt-gutter-md font-mono text-mono-sm text-body-grey">
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>By {article.author}</span>
            </div>
          </div>

          <RevealImage
            src={article.img}
            alt={article.imgAlt}
            speed={1.05}
            immediate
            className="w-full h-[340px] lg:h-[540px] rounded-md mb-section-md"
          />

          <div className="max-w-2xl mx-auto flex flex-col gap-gutter-lg font-body text-body-lg text-body-grey">
            <p className="text-pretty">{article.body[0]}</p>
            {article.body[1] && <p className="text-pretty">{article.body[1]}</p>}
            <div className="border-t border-b border-divider py-gutter-lg my-2">
              <ScrollFillText
                as="blockquote"
                text={article.quote}
                className="font-display text-headline-md"
              />
            </div>
            {article.body[2] && <p className="text-pretty">{article.body[2]}</p>}
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <h2 className="font-headline text-headline-lg text-light-on-surface mb-gutter-lg">
            Related Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/insights/${item.slug}`}
                className="bg-light-surface border border-divider p-gutter-lg rounded-sm hover:border-navy hover:-translate-y-1 transition-all duration-300"
              >
                <span className="font-mono text-mono-sm text-body-grey">{item.category}</span>
                <h3 className="font-title text-title-lg text-light-on-surface mt-2">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
