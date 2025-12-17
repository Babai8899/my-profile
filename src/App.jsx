
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import Home from './modules/Home'
import Education from './modules/Education'
import Employeement from './modules/Employeement'
import Projects from './modules/Projects'
import Skills from './modules/Skills'
import Awards from './modules/Awards'

function App() {

  return (
    <>
    <Router>
      <Navbar/>
      <Routes>
        <Route exact path='/' element={<Home/>}/>
        <Route exact path='/education' element={<Education/>}/>
        <Route exact path='/employeement' element={<Employeement/>}/>
        <Route exact path='/projects' element={<Projects/>}/>
        <Route exact path='/skills' element={<Skills/>}/>
        <Route exact path='/awards' element={<Awards/>}/>
      </Routes>
      <Footer/>
    </Router>
    </>
  )
}

export default App
