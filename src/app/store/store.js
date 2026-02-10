import { configureStore } from '@reduxjs/toolkit'
import patientsReducer from './slices/patientsSlice'
import doctorsReducer from './slices/doctorsSlice'
import appointmentsReducer from './slices/appointmentsSlice'

export const store = configureStore({
  reducer: {
    patients: patientsReducer,
    doctors: doctorsReducer,
    appointments: appointmentsReducer,
  },
})

export default store


