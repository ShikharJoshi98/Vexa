import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import DashboardLayout from "./layouts/DashboardLayout"
import Accounts from "./pages/Accounts"
import Scheduler from "./pages/Scheduler"
import AiComposer from "./pages/AiComposer"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="accounts" element={<Accounts />} />
            <Route path="Scheduler" element={<Scheduler />} />
            <Route path="ai-composer" element={<AiComposer />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
