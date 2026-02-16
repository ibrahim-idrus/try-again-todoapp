// import { Button } from "@/components/ui/button"
import Header from "./Feature/Header"
import Footer from "./Feature/Footer"
import "./app.css"
import Profilepicture from "./img/tikus wleee.jpeg"
import {useState} from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import IsiNugget from "./Pages/IsiNugget"



function App() {
  const colors = ["#2D3C59", "#94A378", "#E5BA41", "#D1855C"];
  const [colorsindex, setcolorindex] = useState(0);
  const nama = "Baim"
  const umur = "1000"

function changecolor() {
  setcolorindex((prev) => (prev + 1) % colors.length);
}
  
  return (
  <>

  <button onClick={changecolor}>
    ubah ras
  </button>
  <div className="card" style={{backgroundColor: colors[colorsindex] }}>
    <img className="cardPicture" src={Profilepicture} alt="profile" />
    <Header nama={nama} umur={umur} />
     <Routes>
          <Route path="/isiNugget" element={<IsiNugget />} />
    </Routes>

    <Footer />
  </div>
  </>
  )
}
export default App 

