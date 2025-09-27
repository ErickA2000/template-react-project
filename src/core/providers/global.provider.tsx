import { LoadingBackdrop } from 'core/components/loadingBackdrop'
import { SnackBar } from 'core/components/snackBar'
import { GlobalContext } from 'core/context/global.context'
import type { SnackBarProps } from 'core/types/snackbar.type'
import { useMemo, useState } from 'react'

type GlobalProviderProps = {
  children: React.ReactNode
}

export const GlobalProvider: React.FC<GlobalProviderProps> = ({ children }) => {
  const [openLoadingBackdrop, setOpenLoadingBackdrop] = useState(false)
  const [showSnackbar, setShowSnackbar] = useState<SnackBarProps | undefined>()

  const values = useMemo(
    () => ({
      openLoadingBackdrop,
      setOpenLoadingBackdrop,
      setShowSnackbar,
    }),
    [openLoadingBackdrop],
  )

  return (
    <GlobalContext.Provider value={values}>
      <>
        {children}
        <LoadingBackdrop open={openLoadingBackdrop} />
        <SnackBar type={showSnackbar?.type ?? 'info'} message={showSnackbar?.message} />
      </>
    </GlobalContext.Provider>
  )
}
