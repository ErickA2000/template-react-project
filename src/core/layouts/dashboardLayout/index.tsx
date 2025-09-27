import { Sidebar } from 'core/components/sidebar'
import './styles.css'
import { Header } from 'core/components/header'

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <Sidebar className="sidebar" />
      <div className="content-area">
        <Header className="header" />
        <main className="main-content">{children}</main>
      </div>
    </div>
  )
}
