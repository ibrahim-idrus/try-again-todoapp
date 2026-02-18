import { Routes, Route } from "react-router-dom"
import MainLayout from "./mainLayout"
import IsiNugget from "./Pages/IsiNugget"


function App() {
  return (
    <Routes>

      {/* route pakai header + footer */}
      <Route element={<MainLayout />}>
        <Route path="/aaa" element={<MainLayout />} />
      </Route>

      {/* route tanpa layout */}
      <Route path="/" element={<IsiNugget />} />
      <Route path="/isiNugget" element={<IsiNugget />} />

    </Routes>
  )
}

export default App
