import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SocialList } from "../../../components/blocks";
import { ContactForm, ContactFormWithType } from "../../../components/contact-form";
import { CopyEmail } from "../../../components/copy-email";
import { EMAIL_FALLBACK, getSettings } from "../../../content/data";
import { pageMeta } from "../../../content/meta";
import { ui } from "../../../content/ui";
import { isLang } from "../../../i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/creemos-juntos">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang].form;
  return pageMeta({ lang, key: "contacto", title: t.title.replace(/\.$/, ""), description: t.lede, settings: await getSettings() });
}

export default async function CreemosJuntos({ params }: PageProps<"/[lang]/creemos-juntos">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const settings = await getSettings();
  const email = settings?.email || EMAIL_FALLBACK;
  const labels = { ...t.form };

  return (
    <div className="contact-page">
      <header className="page-head page-head--form">
        <h1>{t.form.title}</h1>
        <p className="lede">{t.form.lede}</p>
      </header>
      <div className="contact-grid">
        {/* The form reads ?tipo= on the client; the same form, unselected, is what prerenders. */}
        <Suspense fallback={<ContactForm to={email} labels={labels} />}>
          <ContactFormWithType to={email} labels={labels} />
        </Suspense>
        <aside className="contact-aside" aria-labelledby="direct-title">
          <h2 id="direct-title" className="list-head">
            {t.form.direct}
          </h2>
          <a className="aside-mail" href={`mailto:${email}`}>
            {email.slice(0, email.indexOf("@"))}
            <wbr />
            {email.slice(email.indexOf("@"))}
          </a>
          <CopyEmail email={email} label={t.contact.copy} done={t.contact.copied} />
          {(settings?.socials ?? []).length > 0 && (
            <>
              <h2 className="list-head aside-head">{t.form.elsewhere}</h2>
              <SocialList socials={settings!.socials!} className="socials socials--stack" />
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
