import GithubIcon from "@/assets/icons/GithubIcon";
import LinkedinIcon from "@/assets/icons/LinkedinIcon";
import TelegramIcon from "@/assets/icons/TelegramIcon";
import { useTranslations } from "next-intl";

const Footer = () => {
  const t = useTranslations();

  return (
    <footer className="border-t border-white/6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row md:px-8">
        <p>
          © {new Date().getFullYear()} {t("fullname")} · {t("Footer.built")}
        </p>
        <div className="flex items-center gap-1">
          {[
            { href: "https://github.com/Shelpeck", icon: <GithubIcon width={18} height={18} />, label: "GitHub" },
            { href: "https://www.linkedin.com/in/yershat-khabdrashit/", icon: <LinkedinIcon width={18} height={18} />, label: "LinkedIn" },
            { href: "https://t.me/khabdrashit", icon: <TelegramIcon width={18} height={18} />, label: "Telegram" },
          ].map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid h-9 w-9 place-items-center rounded-lg opacity-60 transition hover:bg-white/5 hover:opacity-100"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
