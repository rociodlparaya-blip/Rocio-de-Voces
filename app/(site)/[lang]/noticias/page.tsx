import { notFound } from "next/navigation";
import { ContactBand } from "../../../components/blocks";
import { NewsFront, SectionNav } from "../../../components/news";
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
      <header className="page-head news-head">
        <h1>{t.news.title}</h1>
        <p className="lede">{t.news.lede}</p>
      </header>
      <div className="news">
        <SectionNav sections={sections} lang={lang} />
        {posts.length === 0 ? <p className="empty">{t.news.empty}</p> : <NewsFront posts={posts} lang={lang} />}
      </div>
      <ContactBand lang={lang} settings={settings} />
    </>
  );
}
