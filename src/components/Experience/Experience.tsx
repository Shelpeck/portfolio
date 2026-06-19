import { useTranslations } from "next-intl";
import LinkButton, { LinkButtonType } from "../LinkButton/LinkButton";

const Experience = () => {
  const t = useTranslations("Experience");

  return (
    <section className="max-w-4xl mx-auto px-4 py-12" id="Experience">

      {/* Section Header */}
      <div className="flex flex-col gap-2 mb-12">
        <h2 className="text-4xl font-extrabold tracking-tight from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          {t("title")}
        </h2>
        <p className="text-slate-400 text-base">
          {t("subtitle")}
        </p>
      </div>

      {/* Main Vertical Timeline Wire */}
      <div className="flex flex-col gap-12 border-l-2 border-slate-800 pl-6 md:pl-8 ml-2">

        {/* ==================== ROLE 1: JAIYQDEV ==================== */}
        <div className="relative flex flex-col gap-3">
          {/* Timeline bullet node */}
          <div className="absolute -left-7.75 md:-left-9.75 top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-950" />

          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {t("roles.lead.title")}
            </h3>
            <span className="text-sm font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full w-fit whitespace-nowrap">
              {t("roles.lead.date")}
            </span>
          </div>

          <p className="text-md font-medium text-slate-300">
            {t("roles.lead.company")} — <span className="text-slate-400 italic">{t("roles.lead.location")}</span>
          </p>

          {/* Sub-Project Card: 2Clicks */}
          <div className="mt-4 bg-slate-900/40 border border-slate-800/60 rounded-xl p-5 md:p-6 backdrop-blur-sm">
            <h4 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
              {t("projects.twoclicks.title")}
            </h4>
            <div className="flex flex-row gap-2">
              <LinkButton variant={LinkButtonType.web} href="https://2clicks.ng" />
              <LinkButton variant={LinkButtonType.android} href="https://play.google.com/store/apps/details?id=com.app2click" />
              <LinkButton variant={LinkButtonType.ios} href="https://apps.apple.com/us/app/2clicks-nigeria/id6755455540" />
            </div>
            <ul className="list-disc list-outside ml-4 flex flex-col gap-3 text-slate-400 text-sm leading-relaxed">
              <li>
                <strong className="text-slate-200">{t("projects.twoclicks.bullet1_bold")}</strong> {t("projects.twoclicks.bullet1_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.twoclicks.bullet2_bold")}</strong> {t("projects.twoclicks.bullet2_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.twoclicks.bullet3_bold")}</strong> {t("projects.twoclicks.bullet3_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.twoclicks.bullet4_bold")}</strong> Patched the underlying native layer of the <code className="text-indigo-300 bg-slate-950 px-1.5 py-0.5 rounded text-xs">react-native-fast-image</code> {t("projects.twoclicks.bullet4_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.twoclicks.bullet5_bold")}</strong> {t("projects.twoclicks.bullet5_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.twoclicks.bullet6_bold")}</strong> {t("projects.twoclicks.bullet6_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.twoclicks.bullet7_bold")}</strong> {t("projects.twoclicks.bullet7_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.twoclicks.bullet8_bold")}</strong> {t("projects.twoclicks.bullet8_text")}
              </li>
            </ul>
          </div>

          {/* Sub-Project Card: ReFreshly */}
          <div className="mt-4 bg-slate-900/40 border border-slate-800/60 rounded-xl p-5 md:p-6 backdrop-blur-sm">
            <h4 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
              {t("projects.refreshly.title")}
            </h4>

            <div className="flex flex-row gap-2">
              <LinkButton variant={LinkButtonType.android} href="https://play.google.com/store/apps/details?id=com.refreshly&hl=en" />
            </div>
            <ul className="list-disc list-outside ml-4 flex flex-col gap-3 text-slate-400 text-sm leading-relaxed">
              <li>
                <strong className="text-slate-200">{t("projects.refreshly.bullet1_bold")}</strong> {t("projects.refreshly.bullet1_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.refreshly.bullet2_bold")}</strong> Integrated bi-directional WebSocket pipelines using <code className="text-indigo-300 bg-slate-950 px-1.5 py-0.5 rounded text-xs">Socket.io</code> {t("projects.refreshly.bullet2_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.refreshly.bullet3_bold")}</strong> {t("projects.refreshly.bullet3_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.refreshly.bullet4_bold")}</strong> {t("projects.refreshly.bullet4_text")}
              </li>
              <li>
                <strong className="text-slate-200">{t("projects.refreshly.bullet5_bold")}</strong> Implemented global-ready localization modules using <code className="text-indigo-300 bg-slate-950 px-1.5 py-0.5 rounded text-xs">i18next</code> {t("projects.refreshly.bullet5_text")}
              </li>
            </ul>
          </div>
        </div>

        {/* ==================== ROLE 2: CORE ENTERPRISE LAYER ==================== */}
        <div className="relative flex flex-col gap-3 mt-4">
          {/* Timeline bullet node */}
          <div className="absolute -left-7.75 md:-left-9.75 top-1.5 w-4 h-4 rounded-full bg-slate-700 border-4 border-slate-950" />

          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {t("roles.se.title")}
            </h3>
          </div>

          <ul className="list-disc list-outside ml-4 flex flex-col gap-3 text-slate-400 text-sm leading-relaxed mt-2">
            <li>
              <strong className="text-slate-200">{t("projects.general.bullet1_bold")}</strong> {t("projects.general.bullet1_text")}
            </li>
            <li>
              <strong className="text-slate-200">{t("projects.general.bullet2_bold")}</strong> {t("projects.general.bullet2_text")}
            </li>
            <li>
              <strong className="text-slate-200">{t("projects.general.bullet3_bold")}</strong> {t("projects.general.bullet3_text")}
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Experience;