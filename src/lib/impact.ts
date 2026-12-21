export type ImpactPower = 1 | 2 | 3

let timer: ReturnType<typeof setTimeout> | undefined

export function setImpactDomain(active: boolean) {
  if (typeof document === "undefined") return
  const root = document.documentElement
  const isActive = root.dataset["impactDomain"] === "services"
  if (active === isActive) return

  if (active) {
    root.dataset["impactDomain"] = "services"
    root.dataset["impactStage"] = "0"
  } else {
    delete root.dataset["impactDomain"]
    delete root.dataset["impactStage"]
    root.classList.remove("aq-shaking")
    delete root.dataset["shake"]
    clearTimeout(timer)
    timer = undefined
  }

  window.dispatchEvent(new CustomEvent("aq:impact-domain", { detail: { active } }))
}

/** Marks the Services impact scene and restores its temporary damage when it ends. */
/**
 * Shakes the page and advances the temporary wall/theme-icon fracture stage.
 * Power 1 = light, 3 = heavy. The shake is CSS-only (see "Impact shake" in styles.css).
 */
export function triggerImpact(power: ImpactPower) {
  if (typeof document === "undefined") return
  const root = document.documentElement
  if (root.dataset["impactDomain"] !== "services") return
  root.dataset["shake"] = String(power)
  root.dataset["impactStage"] = String(power)
  root.classList.remove("aq-shaking")
  void root.offsetWidth // restart the animation
  root.classList.add("aq-shaking")
  window.dispatchEvent(new CustomEvent("aq:impact", { detail: { power } }))
  clearTimeout(timer)
  timer = setTimeout(() => {
    root.classList.remove("aq-shaking")
    timer = undefined
  }, 1100)
}
