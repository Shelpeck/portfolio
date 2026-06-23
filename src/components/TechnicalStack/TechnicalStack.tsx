import AppStoreIcon from "@/assets/icons/AppStoreIcon";
import CSSIcon from "@/assets/icons/CSSIcon";
import FirebaseIcon from "@/assets/icons/FirebaseIcon";
import GitIcon from "@/assets/icons/GitIcon";
import GooglePlayIcon from "@/assets/icons/GooglePlayIcon";
import GraphQLIcon from "@/assets/icons/GraphQL";
import HtmlIcon from "@/assets/icons/HtmlIcon";
import JavaScriptIcon from "@/assets/icons/JavaScriptIcon";
import KotlinIcon from "@/assets/icons/KotlinIcon";
import MobXIcon from "@/assets/icons/MobXIcon";
import NestIcon from "@/assets/icons/NestIcon";
import NextjsIcon from "@/assets/icons/NextjsIcon";
import ReactIcon from "@/assets/icons/ReactIcon";
import ReduxIcon from "@/assets/icons/ReduxIcon";
import TailwindIcon from "@/assets/icons/TailwindIcon";
import TypeScriptIcon from "@/assets/icons/TypeScriptIcon";
import { useTranslations } from "next-intl"

interface TechStackItem {
  value: string;
  icon?: React.ReactNode | null; // Defines the icon as a renderable React node
}
const stack: TechStackItem[] = [
  {
    value: 'React',
    icon: <ReactIcon />,
  },
  {
    value: 'React Native',
    icon: <ReactIcon />,
  },
  {
    value: 'Nextjs',
    icon: <NextjsIcon />,
  },
  {
    value: 'Javascript',
    icon: <JavaScriptIcon />,
  },
  {
    value: 'Typescript',
    icon: <TypeScriptIcon />,
  },
  {
    value: 'Git',
    icon: <GitIcon />,
  },
  {
    value: 'CI/CD',
    icon: null,
  },
  {
    value: 'Redux',
    icon: <ReduxIcon />,
  },
  {
    value: 'MobX',
    icon: <MobXIcon />,
  },
  {
    value: 'Tailwind',
    icon: <TailwindIcon />,
  },
  {
    value: 'HTML',
    icon: <HtmlIcon />,
  },
  {
    value: 'CSS',
    icon: <CSSIcon />,
  },
  {
    value: 'REST API',
    icon: null,
  },
  {
    value: 'WebSocket',
    icon: null,
  },
  {
    value: 'GraphQL',
    icon: <GraphQLIcon />,
  },
  {
    value: 'Kotlin',
    icon: <KotlinIcon />,
  },
  {
    value: 'Firebase',
    icon: <FirebaseIcon />,
  },
  {
    value: 'Google play',
    icon: <GooglePlayIcon />,
  },
  {
    value: 'App store',
    icon: <AppStoreIcon />,
  },
  {
    value: 'NestJs',
    icon: <NestIcon />,
  },
];
const TechnicalStack = () => {
  const t = useTranslations()
  return (
    <section className="flex flex-col gap-10" id="TechnicalStack">
      <h2 className="text-3xl">{t('technical_stack')}</h2>
      <div className="flex flex-1 flex-row gap-y-4 gap-x-8 flex-wrap justify-center">
        {stack.map(el => {
          return <p key={el.value} className="flex justify-center items-center bg-primary gap-2 text-[18px]">
            {el.icon && el.icon}
            {el.value}
          </p>
        })}
      </div>
    </section>
  )
}

export default TechnicalStack