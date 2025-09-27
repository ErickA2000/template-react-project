import { GlobalContext } from 'core/context/global.context'
import type { GlobalContextType } from 'core/types/globalContext.type'
import { useContext } from 'react'

export const useGlobalContext = (): GlobalContextType => {
  const context = useContext(GlobalContext)

  if (!context) {
    throw new Error('useGlobalContext must be used within a GlobalProvider')
  }
  return context
}
