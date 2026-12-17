import AndroidIcon from "@/assets/icons/AndroidIcon";
import AppleIcon from "@/assets/icons/AppleIcon";
import WebIcon from "@/assets/icons/WebIcon";
import { ArrowUpRightIcon } from "@/assets/icons/UiIcons";
import { useTranslations } from "next-intl";

export enum LinkButtonType {
  web = "web",
  android = "android",
  ios = "ios",
}

type Props = {
  variant: LinkButtonType;
  href: string;
};

const LinkButton = ({ variant, href }: Props) => {
  const t = useTranslations();

  const content = {
    [LinkButtonType.web]: { icon: <WebIcon width={14} height={14} />, label: t("visit_site") },
    [LinkButtonType.android]: { icon: <AndroidIcon width={14} height={14} />, label: "Google Play" },
    [LinkButtonType.ios]: { icon: <AppleIcon width={14} height={14} />, label: "App Store" },
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/4 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-secondary/50 hover:bg-secondary/10 hover:text-white"
    >
      {content.icon}
      {content.label}
      <ArrowUpRightIcon
        width={12}
        height={12}
        className="text-slate-500 transition group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-secondary"
      />
    </a>
  );
};

export default LinkButton;
