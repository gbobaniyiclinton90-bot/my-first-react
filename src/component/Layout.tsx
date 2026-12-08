import { Outlet } from "react-router-dom"
import Footer from "./Footer"
import Navbar from "./Navbar"


const Layout = () => {
  return (
    <div className="flex flex-col h-[200] w-full bg-sky-200">
      <Navbar/>
      <main className=" h-[80vh] w-full bg-amber-300">
        <Outlet />
      </main>
      <Footer  />
    </div>
  )
}

export default Layout
