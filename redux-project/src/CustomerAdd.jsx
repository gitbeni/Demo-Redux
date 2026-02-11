import React, { use, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addCustomer as addCustomerAction } from './slices/CustomerSlices.js'  

function CustomerAdd() {

    const [customerName, setCustomerName] = useState("")
    const dispatch = useDispatch()
   // const [customers, setCustomers] = useState([])

    const addCustomer = () => {
        if (customerName.trim() !== "") {
           // setCustomers([...customers, customerName])
            dispatch(addCustomerAction(customerName))
            setCustomerName("")
        }
    }

  return (
    <>
    <div>
        <h2>Add Customer</h2>
        <div  className="input-group mb-3">
            <input type="text" className="form-control" placeholder="Enter customer name" aria-label="Customer Name" aria-describedby="button-addon2" value={customerName} onChange={(e)=>setCustomerName(e.target.value)}/>
            <button className="btn btn-outline-secondary" type="button" onClick={addCustomer}>Add Customer</button>
        </div>
        
    </div>
     
     </>
   
  )
}

export default CustomerAdd