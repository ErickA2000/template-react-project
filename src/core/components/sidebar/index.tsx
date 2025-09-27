import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

type SidebarProps = {
  className?: string
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const { t } = useTranslation()
  return (
    <aside className={className}>
      <h2>Sidebar</h2>
      <nav>
        <ul>
          <li>
            <Link to="/">{t('sidebar.options.dashboard')}</Link>
          </li>
          <li>
            <Link to="/chat">{t('sidebar.options.chat')}</Link>
          </li>
          <li>
            <Link to="/documents">{t('sidebar.options.documents')}</Link>
          </li>
          <li>
            <Link to="/databases">{t('sidebar.options.databases')}</Link>
          </li>
          <li>
            <Link to="/connections">{t('sidebar.options.connections')}</Link>
          </li>
        </ul>
      </nav>
    </aside>
  )
}
