import { useTranslations } from "next-intl";
import LinkButton, { LinkButtonType } from "../LinkButton/LinkButton";
import RichText from "../RichText/RichText";
import SectionHeading from "../SectionHeading/SectionHeading";
import ProjectCard from "./ProjectCard";

type ProjectKey = "twoclicks" | "supcrm" | "refreshly" | "meetmaps" | "digix";
type OtherKey = "stock" | "qrlytics" | "lidertelecom" | "platrum" | "capsula";
type Link = { variant: LinkButtonType; href: string };

interface Project {
  key: ProjectKey;
  stack: string[];
  links?: Link[];
  /** DigiX has no project title: its bullets describe the role itself */
  untitled?: boolean;
  hasPeriod?: boolean;
}

interface Role {
  key: "jaiyq" | "digix";
  projects: Project[];
  other?: { key: OtherKey; title: string; stack: string; links?: Link[] }[];
}

const roles: Role[] = [
  {
    key: "jaiyq",
    projects: [
      {
        key: "twoclicks",
        stack: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "TypeORM", "Redis", "Elasticsearch", "OpenSearch", "JWT", "Swagger", "Cloudflare R2", "Next.js", "React Native"],
        links: [
          { variant: LinkButtonType.web, href: "https://2clicks.ng" },
          { variant: LinkButtonType.android, href: "https://play.google.com/store/apps/details?id=com.app2click" },
          { variant: LinkButtonType.ios, href: "https://apps.apple.com/us/app/2clicks-nigeria/id6755455540" },
        ],
      },
      {
        key: "supcrm",
        stack: ["Node.js", "NestJS", "Redis", "Elasticsearch", "React", "Material UI", "Vite"],
      },
      {
        key: "refreshly",
        stack: ["Node.js", "TypeScript", "NestJS", "TypeORM", "Redis", "Elasticsearch", "Socket.io", "JWT", "React Native", "Detox"],
        links: [{ variant: LinkButtonType.android, href: "https://play.google.com/store/apps/details?id=com.refreshly&hl=en" }],
      },
      {
        key: "meetmaps",
        hasPeriod: true,
        stack: ["Java 21", "Spring Boot 3", "Go", "Kafka", "Python", "FastAPI", "OpenCV", "Redis", "Elasticsearch", "Keycloak", "S3", "Docker", "Kubernetes", "React Native (Expo)", "TypeScript", "MapLibre"],
      },
    ],
    other: [
      { key: "stock", title: "Stock Company Platform", stack: "React · MetaMask · C#" },
      {
        key: "qrlytics",
        title: "QRlytics",
        stack: "Next.js · i18n · Payments",
        links: [{ variant: LinkButtonType.web, href: "https://qrlytics.x2.agency/" }],
      },
      {
        key: "lidertelecom",
        title: "Lider Telecom",
        stack: "React Native · MobX",
        links: [
          { variant: LinkButtonType.android, href: "https://play.google.com/store/apps/details?id=com.piconsult.lidertelecom&hl=ru" },
          { variant: LinkButtonType.ios, href: "https://apps.apple.com/ru/app/lider-telecom/id1541143598" },
        ],
      },
      {
        key: "platrum",
        title: "Platrum",
        stack: "React Native · Redux · Swift · Kotlin",
        links: [
          { variant: LinkButtonType.android, href: "https://play.google.com/store/apps/details?id=com.platrum.platrum&hl=ru" },
          { variant: LinkButtonType.ios, href: "https://apps.apple.com/ru/app/platrum/id1580435585" },
        ],
      },
      {
        key: "capsula",
        title: "Capsula",
        stack: "React Native · TypeScript · FCM",
        links: [
          { variant: LinkButtonType.android, href: "https://play.google.com/store/apps/details?id=com.capsula.application&hl=ru" },
          { variant: LinkButtonType.ios, href: "https://apps.apple.com/kz/app/capsulahair-app/id1615177723" },
        ],
      },
    ],
  },
  {
    key: "digix",
    projects: [
      {
        key: "digix",
        untitled: true,
        stack: ["React 17/18", "React Hook Form", "Yup", "Zustand", "TanStack Query", "AG Grid", "Material UI"],
      },
    ],
  },
];

type MessageGroup = { title?: string; items: string[] };

const Experience = () => {
  const t = useTranslations("Experience");
  const tUi = useTranslations("UI");

  return (
    <section id="Experience">
      <SectionHeading eyebrow={tUi("career")} title={t("title")} description={t("subtitle")} />

      <ol className="relative flex flex-col gap-14">
        {/* Timeline line */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-linear-to-b from-secondary/60 via-white/10 to-transparent"
        />

        {roles.map((role, roleIndex) => (
          <li key={role.key} className="relative pl-9">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full border-[3px] border-primary ${
                roleIndex === 0 ? "bg-secondary shadow-[0_0_0_4px_rgb(81_162_255/0.15)]" : "bg-slate-500"
              }`}
            />

            {/* Role header */}
            <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">{t(`roles.${role.key}.title`)}</h3>
                <p className="text-[15px] text-slate-300">
                  <span className="font-medium text-white">{t(`roles.${role.key}.company`)}</span>
                  <span className="mx-2 text-slate-600">·</span>
                  <span className="text-slate-400">{t(`roles.${role.key}.location`)}</span>
                </p>
              </div>
              <div className="flex shrink-0 flex-row items-center gap-2 md:flex-col md:items-end md:gap-1">
                <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 font-mono text-xs font-medium whitespace-nowrap text-secondary">
                  {t(`roles.${role.key}.date`)}
                </span>
                <span className="text-xs text-slate-500">{t(`roles.${role.key}.duration`)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {role.projects.map((project) => {
                const groups = (t.raw(`projects.${project.key}.groups`) as MessageGroup[]).map((g) => ({
                  title: g.title,
                  items: g.items.map((text, i) => <RichText key={i} text={text} />),
                }));
                const total = groups.reduce((n, g) => n + g.items.length, 0);
                const visible = project.untitled ? total : 4;
                return (
                  <ProjectCard
                    key={project.key}
                    title={project.untitled ? undefined : t(`projects.${project.key}.title`)}
                    role={project.untitled ? undefined : t(`projects.${project.key}.role`)}
                    period={project.hasPeriod ? t(`projects.${project.key}.period`) : undefined}
                    description={project.hasPeriod ? t(`projects.${project.key}.description`) : undefined}
                    links={project.links?.map((link) => (
                      <LinkButton key={link.href} variant={link.variant} href={link.href} />
                    ))}
                    stack={project.stack}
                    groups={groups}
                    visible={visible}
                    showMoreLabel={tUi("show_more", { count: Math.max(total - visible, 0) })}
                    showLessLabel={tUi("show_less")}
                  />
                );
              })}

              {role.other && (
                <div className="mt-2">
                  <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                    {tUi("other_projects")}
                  </h4>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {role.other.map((p) => (
                      <li key={p.key} className="card flex flex-col gap-2 p-4">
                        <div className="flex flex-col gap-1">
                          <h5 className="font-semibold text-white">{p.title}</h5>
                          <span className="font-mono text-[10.5px] text-slate-500">{p.stack}</span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-400">{t(`other.${p.key}`)}</p>
                        {p.links && (
                          <div className="mt-auto flex flex-wrap gap-2 pt-1">
                            {p.links.map((link) => (
                              <LinkButton key={link.href} variant={link.variant} href={link.href} />
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
