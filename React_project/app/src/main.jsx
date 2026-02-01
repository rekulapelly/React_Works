import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Laptop} from './laptop.jsx'
import {Vivo} from './components/mobile.jsx'
import Food from './components/swiggy.jsx'
import Fruit from './components/fruits.jsx'
import {Unorderfruits}from './components/fruits.jsx'
import Veg from './components/vegetables.jsx'
import {Vegy} from './components/vegetables.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Food/>
     <Vivo/> 
    <Food/> */}
    {/* <Fruit/> */}
    <Veg/>
    <Vegy/>
    {/* <Unorderfruits/> */}
  </StrictMode>,
)
