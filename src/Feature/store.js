import { configureStore } from "@reduxjs/toolkit";
import magazineSlice from "./magazineSlice";

export const store=configureStore({
  reducer:{
    magazine: magazineSlice,
  },
})