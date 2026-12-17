import { GraduationIcon, MapPinIcon } from "@/assets/icons/UiIcons";
import { useTranslations } from "next-intl";
import SectionHeading from "../SectionHeading/SectionHeading";

const Education = () => {
  const t = useTranslations("Education");

  return (
    <section id="Education">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
      <div className="card flex flex-col gap-5 p-5 sm:flex-row sm:items-center md:p-6">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-secondary/20 to-accent/20 text-secondary">
          <GraduationIcon width={26} height={26} />
        </span>
        <div className="flex flex-1 flex-col gap-1">
          <h3 className="text-lg font-semibold text-white">{t("university")}</h3>
          <p className="text-slate-300">{t("degree")}</p>
          <p className="flex items-center gap-1.5 text-sm text-slate-500">
            <MapPinIcon width={14} height={14} />
            {t("location")}
          </p>
        </div>
        <div className="flex flex-row gap-2 sm:flex-col sm:items-end">
          <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 font-mono text-xs font-medium text-secondary">
            {t("years")}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">{t("gpa")}</span>
        </div>
      </div>
    </section>
  );
};

export default Education;
