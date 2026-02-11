import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeCustomer as removeCustomerAction } from './slices/CustomerSlices.js'

function CustomerList() {
    const customers = useSelector((state) => state.customers.customers);
    const dispatch = useDispatch();
  return (
    <div>
        <h2>Customer List</h2>
        <ul className="list-group">
            {customers.map((customer, index)=>(
                <li className="list-group-item" key={index}>{customer} 
                <button className='btn btn-outline-danger btn-sm' onClick={() => dispatch(removeCustomerAction(customer))}>Remove</button></li>
            ))}
        </ul>
    </div>
  )
}

export default CustomerList