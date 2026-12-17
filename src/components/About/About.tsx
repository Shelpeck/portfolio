import { GaugeIcon, RocketIcon, UsersIcon } from "@/assets/icons/UiIcons";
import { useTranslations } from "next-intl";
import SectionHeading from "../SectionHeading/SectionHeading";

const About = () => {
  const t = useTranslations("About");

  const highlights = [
    { icon: <RocketIcon />, title: t("h1_title"), text: t("h1_text") },
    { icon: <GaugeIcon />, title: t("h2_title"), text: t("h2_text") },
    { icon: <UsersIcon />, title: t("h3_title"), text: t("h3_text") },
  ];

  return (
    <section id="About" className="flex flex-col">
      <SectionHeading eyebrow={t("eyebrow")} />
      <h2 className="text-3xl leading-[1.15] font-semibold tracking-tight md:text-5xl">
        <span className="text-gradient">{t("title")}</span>
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">{t("text")}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {highlights.map((h) => (
          <div key={h.title} className="card p-5 transition hover:-translate-y-0.5 hover:border-white/15">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary/10 text-secondary">{h.icon}</span>
            <h3 className="mt-4 font-semibold text-white">{h.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{h.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
