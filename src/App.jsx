import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './components/Home'
import Notfound from './components/Notfound'


function App() {

  return (
    <>
<BrowserRouter>
<Routes>
  <Route index element={<Home/>}/>

  <Route path='*' element={<Notfound/>}/>
</Routes>

</BrowserRouter>

    </>
  )
}

export default App

