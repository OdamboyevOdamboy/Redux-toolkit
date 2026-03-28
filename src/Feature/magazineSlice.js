import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  count: 0,
  quantity: 0,
  materials: [],
};
const magazineSlice = createSlice({
  name: 'magazine',
  initialState,
  reducers: {
    addCart: (a, b) => {
      a.count += 1;
      a.materials.push(b.payload);
      // console.log(b.payload.price);
    },
    removeCart: (a, b) => {
      a.materials.filter((e) => e.id !== b.payload.id);
      console.log('v');
    },
  },
});
export const { addCart , removeCart} = magazineSlice.actions;
export default magazineSlice.reducer;