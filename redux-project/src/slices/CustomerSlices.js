import { createSlice } from '@reduxjs/toolkit';

export const CustomerSlices = createSlice({
    name: 'customers',
    initialState: { customers: [] },

    reducers: {
        addCustomer: (state, action) => {
            state.customers.push(action.payload);
        },
        removeCustomer: (state, action) => {
            state.customers = state.customers.filter(customer => customer !== action.payload);
        }
    }
});
export const { addCustomer, removeCustomer } = CustomerSlices.actions;
export default CustomerSlices.reducer;