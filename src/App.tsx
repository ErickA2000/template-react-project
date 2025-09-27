import { DashboardLayout } from 'core/layouts/dashboardLayout'
import { BrowserRouter } from 'react-router-dom'
import { AppRouterProvider } from 'core/router'
import { I18nextProvider } from 'react-i18next'
import i18n from 'core/locales'
import { GlobalProvider } from 'core/providers/global.provider'

function App(): React.ReactElement {
  return (
    <BrowserRouter basename="/">
      <I18nextProvider i18n={i18n}>
        <GlobalProvider>
          <DashboardLayout>
            <AppRouterProvider />
          </DashboardLayout>
        </GlobalProvider>
      </I18nextProvider>
    </BrowserRouter>
  )
}

export default App
