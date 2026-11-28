import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactBand } from "../../../../../components/blocks";
import { Newsletter } from "../../../../../components/newsletter";
import { NewsletterModal } from "../../../../../components/newsletter-modal";
import { NewsFront, SectionNav } from "../../../../../components/news";
import { SubHead } from "../../../../../components/sub-head";
import { getNewsSections, getPosts, getSettings } from "../../../../../content/data";
import { pageMeta } from "../../../../../content/meta";
import { paragraphs, tr } from "../../../../../content/text";
import { ui } from "../../../../../content/ui";
import { isLang, LOCALES, SECTION_SEG } from "../../../../../i18n";

export async function generateStaticParams() {
  const sections = await getNewsSections();
  // Cache Components needs at least one path to prerender; an unknown section simply 404s.
  const list = sections.length ? sections.map((s) => s.slug) : ["_"];
  return LOCALES.flatMap((lang) => list.map((section) => ({ lang, section })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/noticias/seccion/[section]">) {
  const { lang, section } = await params;
  if (!isLang(lang)) return {};
  const [sections, settings] = await Promise.all([getNewsSections(), getSettings()]);
  const s = sections.find((x) => x.slug === section);
  if (!s) return {};
  return pageMeta({
    lang,
    key: "noticias",
    rest: `${SECTION_SEG.es}/${section}`,
    restEn: `${SECTION_SEG.en}/${section}`,
    title: `${tr(s.title, lang)} · ${ui[lang].news.title}`,
    description: tr(s.description, lang) || ui[lang].news.lede,
    settings,
  });
}

// The story depends on the URL, so it streams in behind Suspense; the page around it is shared.
export default function SeccionNoticias({ params }: PageProps<"/[lang]/noticias/seccion/[section]">) {
  return (
    <Suspense fallback={<div className="news-wait" aria-busy="true" />}>
      <Section params={params} />
    </Suspense>
  );
}

async function Section({ params }: Pick<PageProps<"/[lang]/noticias/seccion/[section]">, "params">) {
  const { lang, section } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [posts, sections, settings] = await Promise.all([getPosts(), getNewsSections(), getSettings()]);
  const current = sections.find((s) => s.slug === section);
  if (!current) notFound();
  const filed = posts.filter((p) => p.section?.slug === section);
  const [description] = paragraphs(current.description, lang);

  return (
    <>
      <div className="sub">
        <SubHead tono="wash" title={tr(current.title, lang)} lede={description || t.news.lede}>
          <SectionNav sections={sections} lang={lang} current={section} />
        </SubHead>
        <div className="sub-cuerpo news">
          {filed.length === 0 ? <p className="sub-vacio">{t.news.empty}</p> : <NewsFront posts={filed} lang={lang} />}
          <Newsletter lang={lang} source="noticias" />
          <NewsletterModal lang={lang} />
        </div>
      </div>
      <ContactBand lang={lang} settings={settings} />
    </>
  );
}
