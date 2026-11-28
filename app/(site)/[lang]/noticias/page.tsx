import { notFound } from "next/navigation";
import { ContactBand } from "../../../components/blocks";
import { NewsFront, SectionNav } from "../../../components/news";
import { Newsletter } from "../../../components/newsletter";
import { NewsletterModal } from "../../../components/newsletter-modal";
import { SubHead } from "../../../components/sub-head";
import { getNewsSections, getPosts, getSettings } from "../../../content/data";
import { pageMeta } from "../../../content/meta";
import { ui } from "../../../content/ui";
import { isLang } from "../../../i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/noticias">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang].news;
  return pageMeta({ lang, key: "noticias", title: t.title, description: t.lede, settings: await getSettings() });
}

export default async function Noticias({ params }: PageProps<"/[lang]/noticias">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [posts, sections, settings] = await Promise.all([getPosts(), getNewsSections(), getSettings()]);

  return (
    <>
      <div className="sub">
        <SubHead tono="wash" title={t.news.title} lede={t.news.lede}>
          <SectionNav sections={sections} lang={lang} />
        </SubHead>
        <div className="sub-cuerpo news">
          {posts.length === 0 ? <p className="sub-vacio">{t.news.empty}</p> : <NewsFront posts={posts} lang={lang} />}
          <Newsletter lang={lang} source="noticias" />
          <NewsletterModal lang={lang} />
        </div>
      </div>
      <ContactBand lang={lang} settings={settings} />
    </>
  );
}
