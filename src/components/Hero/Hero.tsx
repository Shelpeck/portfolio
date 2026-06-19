import { useTranslations } from "next-intl"


const Hero = () => {
  const t = useTranslations()
  return (
    <div className="flex flex-1 flex-col gap-20">
      <h2 className="text-5xl">
        {t('hello_message')} <span className="text-secondary">{t('fullname')}</span>
      </h2>
      <p className="text-2xl">
        {t('hero_description')}
      </p>
    </div>
  )
}

export default Hero