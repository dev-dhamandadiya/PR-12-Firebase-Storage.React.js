import { configureStore } from "@reduxjs/toolkit";
import employeeRedux from "../features/Employee/EmployeSlice.js"

export const store = configureStore({
    reducer:{
        employees: employeeRedux
    }
})