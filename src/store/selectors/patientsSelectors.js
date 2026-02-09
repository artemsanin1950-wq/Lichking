import { createSelector } from '@reduxjs/toolkit'

const selectPatientsState = (state) => state.patients

export const selectAllPatients = createSelector(
  [selectPatientsState],
  (patientsState) => patientsState.items
)

export const selectSelectedPatient = createSelector(
  [selectPatientsState],
  (patientsState) => patientsState.selectedPatient
)

export const selectPatientsLoading = createSelector(
  [selectPatientsState],
  (patientsState) => patientsState.loading
)

export const selectPatientsError = createSelector(
  [selectPatientsState],
  (patientsState) => patientsState.error
)

export const selectPatientsFilters = createSelector(
  [selectPatientsState],
  (patientsState) => patientsState.filters
)

export const selectFilteredPatients = createSelector(
  [selectAllPatients, selectPatientsFilters],
  (patients, filters) => {
    let filtered = [...patients]

    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(patient =>
        patient.name.toLowerCase().includes(searchLower) ||
        patient.email.toLowerCase().includes(searchLower)
      )
    }

    if (filters.city) {
      filtered = filtered.filter(patient =>
        patient.address?.city === filters.city
      )
    }

    return filtered
  }
)

export const selectPatientsByCity = createSelector(
  [selectAllPatients],
  (patients) => {
    const cities = {}
    patients.forEach(patient => {
      const city = patient.address?.city || 'Не указан'
      if (!cities[city]) {
        cities[city] = []
      }
      cities[city].push(patient)
    })
    return cities
  }
)


