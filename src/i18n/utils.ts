import { ui, DEFAULT_LANG } from "./ui"

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/")
  if (lang in ui) return lang as keyof typeof ui
  return DEFAULT_LANG
}

export function useTranslations(lang: keyof typeof ui) {
  const localizedUI: Record<string, string> = ui[lang]
  return function t(key: keyof (typeof ui)[typeof DEFAULT_LANG]) {
    return key in localizedUI ? localizedUI[key] : ui[DEFAULT_LANG][key]
  }
}
