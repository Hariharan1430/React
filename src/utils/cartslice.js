import { createSlice } from "@reduxjs/toolkit";

const cartslice= createSlice({
    name:'cart',
    initialState:{
        items:[]
    },
    reducers:{
        addcarditems:(select,action)=>{
            select.items.push(action.payload)
        },
        removecarditems:(select,action)=>{
            select.items.pop()
        },
        clearcarditems:(select)=>{
select.items.length=0
        }

    }
})

export const {addcarditems,removecarditems,clearcarditems} =cartslice.actions
export default cartslice.reducer