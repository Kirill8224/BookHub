import { stores } from './api/store.ts'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './ui/App.tsx'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { GetBooks } from './ui/GetBooks.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={'/BookHub/'}>
  <Provider store={stores}>
    <NavLink to={'/'}>главная</NavLink>
    <Routes>
      <Route path='/' element= {<App />}/>
      <Route path='/books/:name' element= {<GetBooks />}/>
    </Routes>
  </Provider>
  </BrowserRouter>
)
