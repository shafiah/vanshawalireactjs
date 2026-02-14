import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import FamilyListComponent from './components/FamilyListComponent'
import FamilyUserComponent from './components/FamilyUserComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import ViewUserComponent from './components/ViewUserComponent'

function App() {

  return (
    <>
      <BrowserRouter>
      <HeaderComponent />
        <Routes>
          <Route path='/' element={<FamilyListComponent />}></Route>
          <Route path='/userlist' element={<FamilyListComponent />}></Route>
          <Route path='/addmember' element={<FamilyUserComponent />}></Route>
          <Route path='/editmember/:familyId' element={<FamilyUserComponent />}></Route>
          <Route path='/viewmember/:familyId' element={<ViewUserComponent />}></Route>
        </Routes>
      <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App
