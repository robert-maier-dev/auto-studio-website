"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type {
  WorkFilterCategory,
  WorkSummary,
} from "@/data/works";
import type { Locale } from "@/lib/i18n";

type FilterOption = {
  category: WorkFilterCategory;
  label: string;
};

type WorkCatalogFilterProps = {
  locale: Locale;
  projects: WorkSummary[];
  filters: FilterOption[];
  copy: {
    filterLabel: string;
    resultCount: string;
    emptyTitle: string;
    emptyMessage: string;
    resetFilter: string;
    detailAction: string;
    demoBadge: string;
  };
};

export function WorkCatalogFilter({
  locale,
  projects,
  filters,
  copy,
}: WorkCatalogFilterProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<WorkFilterCategory>("all");
  const visibleProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="works-catalog__content">
      <div className="works-filter">
        <div className="works-filter__buttons" role="group" aria-label={copy.filterLabel}>
          {filters.map((filter) => (
            <button
              className="works-filter__button"
              data-active={selectedCategory === filter.category}
              type="button"
              aria-pressed={selectedCategory === filter.category}
              key={filter.category}
              onClick={() => setSelectedCategory(filter.category)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <p className="works-filter__count" aria-live="polite" aria-atomic="true">
          {copy.resultCount.replace("{count}", String(visibleProjects.length))}
        </p>
      </div>

      {visibleProjects.length > 0 ? (
        <div className="works-grid" id="works-results">
          {visibleProjects.map((project, index) => (
            <article
              className={
                "work-card work-card--" + project.layout + " work-card--index-" + (index + 1)
              }
              key={project.slug}
            >
              <Link
                className="work-card__link"
                href={"/" + locale + "/works/" + project.slug}
              >
                <figure className="work-card__figure">
                  <div className="work-card__media">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt[locale]}
                      fill
                      sizes="(max-width: 699px) 100vw, (max-width: 1023px) 50vw, 58vw"
                      unoptimized={project.image.src.endsWith(".svg")}
                    />
                    <span className="work-card__demo">{copy.demoBadge}</span>
                    <span className="work-card__number" aria-hidden="true">
                      {project.number}
                    </span>
                  </div>
                  <figcaption className="work-card__body">
                    <span className="work-card__category">{project.categoryLabel}</span>
                    <h2>{project.title}</h2>
                    <p>{project.shortDescription}</p>
                    <span className="work-card__action">
                      {copy.detailAction}
                      <span aria-hidden="true">↗</span>
                    </span>
                  </figcaption>
                </figure>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="works-empty" id="works-results" role="status">
          <p className="home-eyebrow">{copy.emptyTitle}</p>
          <p>{copy.emptyMessage}</p>
          <button
            className="home-text-link works-empty__reset"
            type="button"
            onClick={() => setSelectedCategory("all")}
          >
            {copy.resetFilter}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}
    </div>
  );
}
