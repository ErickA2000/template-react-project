import type { SnackBarProps } from './snackbar.type'

export type GlobalContextType = {
  openLoadingBackdrop: boolean
  setOpenLoadingBackdrop: React.Dispatch<React.SetStateAction<boolean>>
  setShowSnackbar?: React.Dispatch<React.SetStateAction<SnackBarProps | undefined>>
}
