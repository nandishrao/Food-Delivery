import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name :"cart",
    initialState : {
        items : []
    },
    reducers : {
        addItem : (state , action)=>{
            state.items.push(action.payload);
        },
        removeItem : (state)=>{
            state.items.pop();
        },
        clearCart : (state , action)=>{
            state.items.length=0
        }
    }
})
export const {addItem , removeItem , clearCart} = cartSlice.actions;//basic object destructuring....
export default cartSlice.reducer;
// it is exported this way because as told the redux store is whole big ass object