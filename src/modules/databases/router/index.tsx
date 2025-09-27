import { Route, Routes } from 'react-router-dom'
import { Home } from '../pages/home'
import { Detail } from '../pages/detail'

export const RouterProvider: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/detail/:id" element={<Detail />} />
    </Routes>
  )
}
