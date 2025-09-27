import type { GlobalContextType } from 'core/types/globalContext.type'
import { createContext } from 'react'

const ContextValue: GlobalContextType = {
  openLoadingBackdrop: false,
  setOpenLoadingBackdrop: () => {},
}

export const GlobalContext = createContext<GlobalContextType>(ContextValue)
