import { useTranslations } from "next-intl";
import ChangeLanguage from "../ChangeLanguage/ChangeLanguage";
import CVViewer from "../CVViewer/CVViewer";

const Header = () => {
  const t = useTranslations();

  const links = [
    { href: "#About", label: t("nav.about") },
    { href: "#TechnicalStack", label: t("nav.skills") },
    { href: "#Experience", label: t("nav.experience") },
    { href: "#Education", label: t("nav.education") },
    { href: "#Contact", label: t("nav.contact") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/6 bg-primary/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label={t("fullname")}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-secondary to-accent text-sm font-semibold text-white">
            YK
          </span>
          <span className="hidden text-[15px] font-semibold tracking-tight text-white sm:block">{t("fullname")}</span>
        </a>

        <nav className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1 text-sm text-slate-400">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-lg px-3 py-2 transition hover:bg-white/5 hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <ChangeLanguage />
          <CVViewer />
        </div>
      </div>
    </header>
  );
};

export default Header;
