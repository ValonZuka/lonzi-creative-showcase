import { useEffect, useState } from "react"
import { useLocale } from "@/lib/i18n"

export function MobileDesktopNotice() {
  const { t } = useLocale()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)").matches
    if (!mobile) return

    setVisible(true)
    const timeout = window.setTimeout(() => setVisible(false), 4000)
    return () => window.clearTimeout(timeout)
  }, [])

  if (!visible) return null

  return (
    <div
      role="status"
      className="mobile-notice-pulse pointer-events-none fixed left-1/2 top-[4.75rem] z-[45] flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-center text-xs font-medium backdrop-blur-md"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
      </span>
      <span>{t("For a better experience, switch to desktop.")}</span>
    </div>
  )
}
