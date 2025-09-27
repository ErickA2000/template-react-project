import type { SnackBarProps } from 'core/types/snackbar.type'
import './styles.css'
import { useGlobalContext } from 'core/hooks/useGlobalContext.hook'

export const SnackBar: React.FC<SnackBarProps> = ({ message, type }) => {
  const { setShowSnackbar } = useGlobalContext()

  return (
    <div className={`snackbar ${type} ${message ? 'open' : 'closed'}`}>
      <p>{message}</p>
      <button onClick={() => setShowSnackbar?.(undefined)} className="close-button">
        &times;
      </button>
    </div>
  )
}
