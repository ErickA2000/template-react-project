import './styles.css'

type LoadingBackdropProps = {
  open: boolean
}

export const LoadingBackdrop: React.FC<LoadingBackdropProps> = ({ open }) => {
  return (
    <div className={`loading-backdrop ${open ? 'open' : 'closed'}`}>
      <div className="loading-spinner"></div>
    </div>
  )
}
