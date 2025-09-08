
import './App.css'
import Rout from './Rout'
import Frontpage from './components/Frontpage'
import { BrowserRouter } from 'react-router-dom'

function App() {
  return (
    <>
    <BrowserRouter>
    <Rout/>
    </BrowserRouter>
    </>
  )
}

export default App
