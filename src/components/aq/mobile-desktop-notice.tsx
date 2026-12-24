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
      className="pointer-events-none fixed left-1/2 top-[4.75rem] z-[45] w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full border border-border bg-background/95 px-4 py-2 text-center text-xs text-muted-foreground shadow-lg backdrop-blur-md"
    >
      {t("For a better experience, switch to desktop.")}
    </div>
  )
}
