import AndroidIcon from "@/assets/icons/AndroidIcon";
import AppleIcon from "@/assets/icons/AppleIcon";
import CSSIcon from "@/assets/icons/CSSIcon";
import GitIcon from "@/assets/icons/GitIcon";
import GithubIcon from "@/assets/icons/GithubIcon";
import HtmlIcon from "@/assets/icons/HtmlIcon";
import JavaScriptIcon from "@/assets/icons/JavaScriptIcon";
import KotlinIcon from "@/assets/icons/KotlinIcon";
import NestIcon from "@/assets/icons/NestIcon";
import NextjsIcon from "@/assets/icons/NextjsIcon";
import ReactIcon from "@/assets/icons/ReactIcon";
import ReduxIcon from "@/assets/icons/ReduxIcon";
import SocketIoIcon from "@/assets/icons/SocketIoIcon";
import TypeScriptIcon from "@/assets/icons/TypeScriptIcon";
import { useTranslations } from "next-intl";
import { ComponentType, SVGProps } from "react";
import SectionHeading from "../SectionHeading/SectionHeading";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

interface TechStackItem {
  value: string;
  icon?: Icon;
}

interface SkillLevel {
  key: "advanced" | "intermediate" | "basic" | "also";
  /** Filled dots out of 3; 0 for the "also used" group */
  dots: number;
  items: TechStackItem[];
}

// Levels follow the hh.kz resume
const levels: SkillLevel[] = [
  {
    key: "advanced",
    dots: 3,
    items: [
      { value: "React", icon: ReactIcon },
      { value: "React Native", icon: ReactIcon },
      { value: "TypeScript", icon: TypeScriptIcon },
      { value: "JavaScript", icon: JavaScriptIcon },
      { value: "Next.js", icon: NextjsIcon },
      { value: "Redux", icon: ReduxIcon },
      { value: "REST API" },
      { value: "PostgreSQL" },
      { value: "HTML5", icon: HtmlIcon },
      { value: "CSS3", icon: CSSIcon },
    ],
  },
  {
    key: "intermediate",
    dots: 2,
    items: [
      { value: "Node.js" },
      { value: "NestJS", icon: NestIcon },
      { value: "TypeORM" },
      { value: "SQL" },
      { value: "Redis" },
      { value: "Apache Kafka" },
      { value: "Docker" },
      { value: "Docker Compose" },
      { value: "Git", icon: GitIcon },
      { value: "GitHub", icon: GithubIcon },
      { value: "SCSS" },
      { value: "UI" },
    ],
  },
  {
    key: "basic",
    dots: 1,
    items: [
      { value: "Android", icon: AndroidIcon },
      { value: "iOS", icon: AppleIcon },
      { value: "Kotlin", icon: KotlinIcon },
    ],
  },
  {
    key: "also",
    dots: 0,
    items: [
      { value: "Elasticsearch" },
      { value: "Socket.io", icon: SocketIoIcon },
      { value: "Java / Spring Boot" },
      { value: "Go" },
      { value: "Python / FastAPI" },
      { value: "Kubernetes" },
      { value: "Keycloak" },
      { value: "MapLibre" },
      { value: "Detox" },
    ],
  },
];

const TechnicalStack = () => {
  const t = useTranslations("Skills");

  return (
    <section id="TechnicalStack">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
      <div className="grid gap-4 sm:grid-cols-2">
        {levels.map((level) => (
          <div key={level.key} className={`card p-5 ${level.key === "advanced" || level.key === "intermediate" ? "sm:col-span-2" : ""}`}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="font-semibold text-white">{t(level.key)}</h3>
              {level.dots > 0 && (
                <span className="flex gap-1" aria-hidden="true">
                  {[1, 2, 3].map((d) => (
                    <span
                      key={d}
                      className={`h-1.5 w-5 rounded-full ${d <= level.dots ? "bg-secondary" : "bg-white/10"}`}
                    />
                  ))}
                </span>
              )}
            </div>
            <ul className="flex flex-wrap gap-2">
              {level.items.map(({ value, icon: ItemIcon }) => (
                <li
                  key={value}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/8 bg-white/3 px-3 py-1.5 text-sm text-slate-200 transition hover:border-secondary/40 hover:bg-secondary/10"
                >
                  {ItemIcon ? (
                    <ItemIcon width={15} height={15} />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  )}
                  {value}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechnicalStack;
