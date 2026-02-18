// src/layouts/ComponentLayout.tsx
import { useState } from "react"
import Profilepicture from "./img/tikus wleee.jpeg"
import Header from "./Feature/Header"
import Footer from "./Feature/Footer"

export default function ComponentLayout() {

  const colors = ["#2D3C59", "#94A378", "#E5BA41", "#D1855C"];
  const [colorsindex, setcolorindex] = useState(0);

  function changecolor() {
    setcolorindex(prev => (prev + 1) % colors.length);
  }

  const nama = "Baim"
  const umur = "1000"

  return (
    <>
     <button onClick={changecolor} style={{ marginBottom: "1rem" }}>
          ubah warna
    </button>
    <div className="card" style={{ backgroundColor: colors[colorsindex] }}>
          <img className="cardPicture" src={Profilepicture} alt="profile" />
    <Header nama={nama} umur={umur} />
      <Footer />
    </div>
    </>
  )
}
