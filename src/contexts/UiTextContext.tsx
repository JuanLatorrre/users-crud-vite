import { createContext, useContext, type ReactNode } from 'react'
import { texts, type UiTexts } from '../config/texts'

const UiTextContext = createContext<UiTexts>(texts)

export function UiTextProvider({ children }: { children: ReactNode }) {
  return <UiTextContext.Provider value={texts}>{children}</UiTextContext.Provider>
}

export function useUiText() {
  return useContext(UiTextContext)
}
