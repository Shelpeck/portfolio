"use client"

import GlobIcon from "@/assets/icons/GlobIcon"
import { useState } from "react"
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const languages = [{
  value: 'en',
  label: 'ENG',
}, {
  value: 'ru',
  label: 'РУС',
}, {
  value: 'kz',
  label: 'ҚАЗ',
}]


const ChangeLanguage = () => {
  const [visible, setVisible] = useState(false)
  const currentLocale = useLocale()

  const router = useRouter()
  const pathname = usePathname()

  // 4. Find the matching display label based on the current active URL locale
  const currentLanguageLabel = languages.find(el => el.value === currentLocale)?.label || languages[0].label

  const handleLanguageChange = (el: { value: string, label: string }) => {
    // 5. Change the URL prefix smoothly (e.g., /en/about -> /ru/about)
    router.replace(pathname, { locale: el.value })
    setVisible(false)
  }

  return (
    <div
      className="relative flex justify-center items-center cursor-pointer h-fit gap-2"
      onClick={() => setVisible(true)}
    >
      <GlobIcon />
      {currentLanguageLabel}
      {
        visible &&
        <div
          className="absolute bg-gray-500 flex flex-col rounded-2xl top-6 cursor-pointer z-999 overflow-hidden left-0 right-0 justify-center items-center "
          onMouseLeave={() => setVisible(false)}
        >
          {languages.map(el => {
            return (
              <div key={el.value} className="hover:bg-gray-400 w-full py-2 text-center" onClick={() => handleLanguageChange(el)}>
                {el.label}
              </div>
            )
          })}
        </div>
      }
    </div>
  )
}

export default ChangeLanguage