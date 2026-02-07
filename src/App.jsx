import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Fileone } from './Fileone'
import { Filetwo } from './Filetwo'
import { Hooks } from './Hooks'
import { Task1 } from './Task1'
import { Task2 } from './Task2'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Task3 } from './Task3'
import { Product } from './Product'
import { Cart } from './Cart'
import { Effect } from './Effect'
import { Status } from './Status'
import { Etheme } from './Etheme'
import { Refer } from './Refer'
import { Callback } from './Callback'

function App() {

  const [cart, setCart] = useState([])

  return (
    <>

      <BrowserRouter>
        <Routes>

          <Route path='/' element={<Fileone></Fileone>}></Route>
          <Route path='/filetwo' element={<Filetwo></Filetwo>}></Route>
          <Route path='/task2' element={<Task2></Task2>}></Route>
          <Route path='/task1' element={<Task1></Task1>}></Route>
          <Route path='/task3' element={<Task3></Task3>}></Route>
          <Route path='/product' element={<Product cart={cart} setCart={setCart}></Product>}></Route>
          <Route path='/cart' element={<Cart cart={cart} setCart = {setCart}></Cart>}></Route>
          <Route path='/effect' element = {<Effect></Effect>}></Route>
          <Route path='/status' element ={<Status></Status>}></Route>
          <Route path='/etheme' element ={<Etheme></Etheme>}></Route>
          <Route path='/refer' element = {<Refer></Refer>}></Route>
          <Route path='/callback' element ={<Callback></Callback>}></Route>

        </Routes>


      </BrowserRouter>

    </>
  )
}

export default App

