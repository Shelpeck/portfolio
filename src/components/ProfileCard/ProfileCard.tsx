import GithubIcon from "@/assets/icons/GithubIcon";
import LinkedinIcon from "@/assets/icons/LinkedinIcon";
import TelegramIcon from "@/assets/icons/TelegramIcon";
import { CodeIcon, MailIcon, MapPinIcon } from "@/assets/icons/UiIcons";
import { useTranslations } from "next-intl";
import Image from "next/image";
import CVViewer from "../CVViewer/CVViewer";
import avatar from "@/assets/avatar.jpg";

const contacts = [
  { label: "yershhabdrashit@gmail.com", href: "mailto:yershhabdrashit@gmail.com", icon: <MailIcon width={16} height={16} /> },
  { label: "@khabdrashit", href: "https://t.me/khabdrashit", icon: <TelegramIcon width={16} height={16} /> },
  { label: "yershat-khabdrashit", href: "https://www.linkedin.com/in/yershat-khabdrashit/", icon: <LinkedinIcon width={16} height={16} /> },
  { label: "Shelpeck", href: "https://github.com/Shelpeck", icon: <GithubIcon width={16} height={16} /> },
  { label: "LeetCode · Yersh", href: "https://leetcode.com/u/Yersh/", icon: <CodeIcon width={16} height={16} /> },
];

const ProfileCard = () => {
  const t = useTranslations();

  const facts = [
    { label: t("Profile.experience_label"), value: t("Profile.experience_value") },
    { label: t("Profile.format_label"), value: t("Profile.format_value") },
    { label: t("Profile.employment_label"), value: t("Profile.employment_value") },
  ];

  const languages = [
    { name: t("Profile.lang_kz"), level: t("Profile.lang_kz_level"), value: 100 },
    { name: t("Profile.lang_ru"), level: t("Profile.lang_ru_level"), value: 95 },
    { name: t("Profile.lang_en"), level: t("Profile.lang_en_level"), value: 80 },
  ];

  return (
    <div className="card overflow-hidden">
      {/* Cover */}
      <div className="h-20 bg-linear-to-br from-secondary/40 via-accent/25 to-transparent" />

      <div className="-mt-11 flex flex-col gap-6 px-6 pb-6">
        {/* Identity */}
        <div className="flex flex-col gap-4">
          <Image
            src={avatar}
            alt={t("fullname")}
            width={88}
            height={88}
            priority
            placeholder="blur"
            className="h-22 w-22 rounded-2xl border-4 border-surface object-cover shadow-lg shadow-secondary/20"
          />
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-semibold tracking-tight text-white">{t("fullname")}</h1>
            <p className="text-[15px] font-medium text-slate-300">{t("Profile.position")}</p>
            <p className="flex items-center gap-1.5 text-sm text-slate-400">
              <MapPinIcon width={15} height={15} />
              {t("Profile.location")}
            </p>
            <p className="text-xs text-slate-500">{t("Profile.relocation")}</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t("Profile.status")}
          </span>
        </div>

        {/* Quick facts */}
        <dl className="flex flex-col gap-2">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-white/6 bg-white/3 px-3 py-2.5"
            >
              <dt className="text-[11px] uppercase tracking-wider text-slate-500">{fact.label}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-white">{fact.value}</dd>
            </div>
          ))}
        </dl>


        <CVViewer variant="card" />

        {/* Contacts */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-medium uppercase tracking-wider text-slate-500">{t("Profile.contacts")}</h2>
          <ul className="flex flex-col">
            {contacts.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group -mx-2 flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/5 text-slate-300 group-hover:text-white">
                    {c.icon}
                  </span>
                  <span className="truncate">{c.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Languages */}
        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-medium uppercase tracking-wider text-slate-500">{t("Profile.languages")}</h2>
          <ul className="flex flex-col gap-3">
            {languages.map((l) => (
              <li key={l.name} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-slate-200">{l.name}</span>
                  <span className="text-xs text-slate-500">{l.level}</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/6">
                  <div className="h-full rounded-full bg-linear-to-r from-secondary to-accent" style={{ width: `${l.value}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
