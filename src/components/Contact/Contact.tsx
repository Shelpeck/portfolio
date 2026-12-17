import { MailIcon, SendIcon } from "@/assets/icons/UiIcons";
import { useTranslations } from "next-intl";

const Contact = () => {
  const t = useTranslations("Contact");

  return (
    <section id="Contact" className="card relative overflow-hidden p-8 md:p-10">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-secondary/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="relative flex flex-col gap-4">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-secondary">{t("eyebrow")}</span>
        <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-white md:text-4xl">{t("title")}</h2>
        <p className="max-w-xl leading-relaxed text-slate-400">{t("text")}</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <a
            href="mailto:yershhabdrashit@gmail.com"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:bg-slate-200 active:scale-[0.98]"
          >
            <MailIcon width={16} height={16} />
            {t("email")}
          </a>
          <a
            href="https://t.me/khabdrashit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 active:scale-[0.98]"
          >
            <SendIcon width={16} height={16} />
            {t("telegram")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
