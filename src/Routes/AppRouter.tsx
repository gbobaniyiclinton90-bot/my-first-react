import { Route, Routes } from "react-router-dom"
import Home from "../Pages/Home"
import Whatwedo from "../Pages/Whatwedo"
import About from "../Pages/About"
import Errore from "../Pages/Errore"
import Layout from "../component/Layout"

const AppRouter = () => {
  return (
    <div>
        <Routes>
      <Route element = {<Layout/>}>
                
      <Route path="/home" element = {<Home />} />
      <Route path="/What we do" element= {<Whatwedo />} />
      <Route path="/About" element= {<About />} />
      <Route path="/*" element= {<Errore />} />
       
       </Route>
      
    </Routes>
    </div>
  )
}

export default AppRouter
