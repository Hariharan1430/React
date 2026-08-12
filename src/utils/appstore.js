import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../utils/cartslice'

const appstore=configureStore({
    reducer:{
        cart:cartReducer
    }
});

export default appstore;