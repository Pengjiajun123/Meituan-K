import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import DessertChannelPage from './pages/DessertChannelPage'
import FoodChannelPage from './pages/FoodChannelPage'
import HeatwaveDetailPage from './pages/HeatwaveDetailPage'
import FollowHeatwavePage from './pages/FollowHeatwavePage'
import MerchantAssistantPage from './pages/MerchantAssistantPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/dessert" replace />} />
          <Route path="/dessert" element={<DessertChannelPage />} />
          <Route path="/food" element={<FoodChannelPage />} />
          <Route path="/detail/:id" element={<HeatwaveDetailPage />} />
          <Route path="/follow" element={<FollowHeatwavePage />} />
          <Route path="/merchant" element={<MerchantAssistantPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
