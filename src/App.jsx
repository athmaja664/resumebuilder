import { Route, Router, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import PageNotFound from './pages/PageNotFound'
import ResumeGeneratorPage from './pages/ResumeGeneratorPage'
import History from './pages/History'
import Fom from './components/Fom'


function App() {
  

  return (
    <>
     <Header/>
     <Routes>
      <Route path='/' element={<LandingPage/>}/>
       <Route path='/history' element={<History/>}/>
       <Route path='/form' element={<Fom/>}/>
       <Route path='/resume' element={<ResumeGeneratorPage/>}/>
        <Route path='/*' element={<PageNotFound/>}/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
