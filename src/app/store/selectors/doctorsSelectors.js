import { createSelector } from '@reduxjs/toolkit'

const selectDoctorsState = (state) => state.doctors

export const selectAllDoctors = createSelector(
  [selectDoctorsState],
  (doctorsState) => doctorsState.items
)

export const selectSelectedDoctor = createSelector(
  [selectDoctorsState],
  (doctorsState) => doctorsState.selectedDoctor
)

export const selectDoctorsLoading = createSelector(
  [selectDoctorsState],
  (doctorsState) => doctorsState.loading
)

export const selectDoctorsError = createSelector(
  [selectDoctorsState],
  (doctorsState) => doctorsState.error
)

export const selectDoctorsBySpecialization = createSelector(
  [selectAllDoctors],
  (doctors) => {
    const specializations = {}
    doctors.forEach(doctor => {
      const spec = doctor.specialization || 'Не указано'
      if (!specializations[spec]) {
        specializations[spec] = []
      }
      specializations[spec].push(doctor)
    })
    return specializations
  }
)


