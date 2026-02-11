import {configureStore} from '@reduxjs/toolkit';
import CustomerSlices from './slices/CustomerSlices.js';

export const store = configureStore({
    devtools: true,
    reducer: {
        customers: CustomerSlices
    },
});