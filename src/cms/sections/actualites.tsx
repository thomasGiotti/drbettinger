import { z } from "astro/zod";
import { DataScope, defineBlock, Editable, useScope, WithScope, useData, useEditing, useRoute, useSelectable, type BlockProps } from "@giotti/cms/blocks";
import type { Article, ArticlesData } from "../data";
import { formatDate } from "../site";
import { CallButton, HeroShell, heroEyebrowClass, heroSubtitleClass, heroTitleClass, t, useShown } from "./common";
import type { ReactNode } from "react";

/** Page Actualités (liste) et page d'un article (une page par élément de articles.json). */

/** Articles du plus récent au plus ancien. */
function useSorted() {
  const { list } = useData<ArticlesData>("articles");
  return list.map((article, index) => ({ article, index })).sort((a, b) => b.article.date.localeCompare(a.article.date));
}

/* ---------- Liste ---------- */

const listSchema = z.strictObject({
  read: t("Lien des cartes", 40),
});

function Card({ article, index, read }: { article: Article; index: number; read: ReactNode }) {
  const select = useSelectable();
  return (
    <DataScope data="articles" path={`list.${index}`}>
      <a
        href={`/actualites/${article.slug}/`}
        className="group flex flex-col gap-4 rounded-[2rem] bg-white p-8 ring-1 ring-ink-soft/10 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-accent-dark motion-reduce:hover:translate-y-0"
        {...select}
      >
        <span className="text-[0.8rem] font-medium tracking-wide-label uppercase text-ink-soft">{formatDate(article.date)}</span>
        <Editable as="span" className="font-serif text-xl leading-snug text-ink" field="title" />
        <Editable as="span" className="line-clamp-2 leading-relaxed text-ink-soft" field="excerpt" />
        <span className="mt-auto font-medium text-navy underline decoration-navy/30 underline-offset-[6px] group-hover:decoration-navy">
          {read} <span aria-hidden="true">→</span>
        </span>
      </a>
    </DataScope>
  );
}

function List(_: BlockProps<z.output<typeof listSchema>>) {
  const sorted = useSorted();
  // Le lien des cartes est un champ du bloc, affiché à l'intérieur du scope de chaque article.
  const scope = useScope();
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          {sorted.map(({ article, index }) => (
            <Card key={article.slug} article={article} index={index} read={<WithScope scope={scope}><Editable field="read" /></WithScope>} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Article ---------- */

function useArticle() {
  const { list } = useData<ArticlesData>("articles");
  const { slug } = useRoute().params;
  const index = Math.max(0, list.findIndex((a) => a.slug === slug));
  return { article: list[index], index };
}

const articleHeroSchema = z.strictObject({
  byline: t("Avant le nom de l'auteur", 20),
});

function ArticleHero(_: BlockProps<z.output<typeof articleHeroSchema>>) {
  const { article, index } = useArticle();
  const shown = useShown();
  if (!article) return null;
  return (
    <HeroShell>
      <p className={heroEyebrowClass}>{formatDate(article.date)}</p>
      <DataScope data="articles" path={`list.${index}`}>
        <Editable as="h1" className={heroTitleClass} field="title" />
      </DataScope>
      {shown(article.author) && (
        <p className={heroSubtitleClass}>
          <Editable field="byline" />{" "}
          <DataScope data="articles" path={`list.${index}`}>
            <Editable field="author" />
          </DataScope>
        </p>
      )}
    </HeroShell>
  );
}

const articleBodySchema = z.strictObject({
  disclaimer: t("Avertissement (si l'article n'a pas d'encadré)", 300),
  cta: t("Bouton", 40),
});

type Part = { kind: "p" | "h2" | "note"; i: number } | { kind: "ul"; items: number[] };

/** Regroupe les éléments de liste consécutifs dans une même liste à puces. */
function group(content: Article["content"]): Part[] {
  const parts: Part[] = [];
  content.forEach((c, i) => {
    const last = parts[parts.length - 1];
    if (c.kind === "li") {
      if (last?.kind === "ul") last.items.push(i);
      else parts.push({ kind: "ul", items: [i] });
    } else parts.push({ kind: c.kind, i });
  });
  return parts;
}

function ArticleBody(_: BlockProps<z.output<typeof articleBodySchema>>) {
  const { article, index } = useArticle();
  const editing = useEditing();
  if (!article) return null;
  const hasNote = article.content.some((c) => c.kind === "note");
  const field = (i: number) => `content.${i}.text`;
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-2xl px-6 lg:px-10">
        <DataScope data="articles" path={`list.${index}`}>
          <div className="space-y-6 leading-relaxed text-ink">
            {group(article.content).map((part, k) => {
              if (part.kind === "h2")
                return (
                  <div key={k} className="!mt-14 inline-flex flex-col items-start text-left first:!mt-0">
                    <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-[2.75rem]">
                      <Editable as="span" className="highlight" field={field(part.i)} />
                    </h2>
                  </div>
                );
              if (part.kind === "ul")
                return (
                  <ul key={k} className="ml-5 list-disc space-y-2 text-ink-soft marker:text-accent-dark">
                    {part.items.map((i) => (
                      <Editable key={i} as="li" field={field(i)} />
                    ))}
                  </ul>
                );
              if (part.kind === "note") return <Editable key={k} as="p" className="border-l-2 border-accent pl-4 text-sm italic text-ink-soft" field={field(part.i)} />;
              return <Editable key={k} as="p" className="text-ink-soft" field={field(part.i)} />;
            })}
          </div>
        </DataScope>

        <div className="mt-14 flex flex-col items-center gap-6 border-t border-ink-soft/10 pt-14 text-center">
          {(!hasNote || editing) && <Editable as="p" className="max-w-md text-ink-soft" field="disclaimer" />}
          <CallButton field="cta" variant="navy" />
        </div>
      </div>
    </section>
  );
}

export const actualites = {
  "articles-list": defineBlock({
    type: "articles-list",
    label: "Actualités : liste",
    schema: listSchema,
    defaults: () => ({ read: "Lire l'article" }),
    component: List,
  }),
  "article-hero": defineBlock({
    type: "article-hero",
    label: "Article : en-tête",
    schema: articleHeroSchema,
    defaults: () => ({ byline: "Par" }),
    component: ArticleHero,
  }),
  "article-body": defineBlock({
    type: "article-body",
    label: "Article : contenu",
    schema: articleBodySchema,
    defaults: () => ({ disclaimer: "Texte.", cta: "Prendre rendez-vous" }),
    component: ArticleBody,
  }),
};
