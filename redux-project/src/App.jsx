import React from 'react'
import './App.css'
import CustomerAdd from './CustomerAdd'
import CustomerList from './CustomerList'

function App() {

  return (
    <>
      <h1>Welcome to the Redux Customer Management App</h1>
      <CustomerAdd />
      <CustomerList />
      
    </>
  )
}

export default App
