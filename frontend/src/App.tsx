import { Navigate, Route, Routes } from 'react-router-dom'
import MobileShell from './layouts/MobileShell'
import Home from './pages/Home'
import Alerts from './pages/Alerts'
import Camera from './pages/Camera'
import Talk from './pages/Talk'
import Devices from './pages/Devices'
import Settings from './pages/Settings'
import Auth from './pages/Auth'
import Onboarding from './pages/Onboarding'
import Guide from './pages/Guide'
import ElderProfile from './pages/ElderProfile'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth />} />
      <Route path="/forgot-password" element={<Auth />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/guide" element={<Guide />} />
      <Route element={<MobileShell />}>
        <Route path="/home" element={<Home />} />
        <Route path="/elder-profile" element={<ElderProfile />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/camera" element={<Camera />} />
        <Route path="/talk" element={<Talk />} />
        <Route path="/devices" element={<Devices />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
