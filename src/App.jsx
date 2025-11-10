
import { BrowserRouter, Route, Routes } from 'react-router'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'


function App() {


  return (
    <>
      <BrowserRouter>

      {/* {navbar} */}

      <Navbar />

        <Routes>
          
          <Route path='/' element={<Home />} />

        </Routes>


        {/* {Footer} */}

        <Footer />
        
      </BrowserRouter>

    </>
  )
}

export default App
