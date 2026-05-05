import type { InputProblem, InputPin } from "lib/types/InputProblem"

const getSectionNameForPin = (
  sectionByComponentName: Map<string, string>,
  pin: InputPin & { chipId?: string },
) => {
  if (pin.chipId) {
    const chipSection = sectionByComponentName.get(pin.chipId)
    if (chipSection) return chipSection
  }

  const componentName = pin.pinId.split(".")[0]
  return componentName ? sectionByComponentName.get(componentName) : undefined
}

export const arePinsInDifferentSchematicSections = (
  inputProblem: InputProblem,
  p1: InputPin & { chipId?: string },
  p2: InputPin & { chipId?: string },
) => {
  const sections = inputProblem.schematicSections
  if (!sections?.length) return false

  const sectionByComponentName = new Map<string, string>()
  for (const section of sections) {
    for (const member of section.members) {
      if (!sectionByComponentName.has(member)) {
        sectionByComponentName.set(member, section.refernceName)
      }
    }
  }

  const s1 = getSectionNameForPin(sectionByComponentName, p1)
  const s2 = getSectionNameForPin(sectionByComponentName, p2)

  return !!s1 && !!s2 && s1 !== s2
}
