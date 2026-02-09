import { createSelector } from '@reduxjs/toolkit'

const selectAppointmentsState = (state) => state.appointments

export const selectAllAppointments = createSelector(
  [selectAppointmentsState],
  (appointmentsState) => appointmentsState.items
)

export const selectSelectedAppointment = createSelector(
  [selectAppointmentsState],
  (appointmentsState) => appointmentsState.selectedAppointment
)

export const selectAppointmentsLoading = createSelector(
  [selectAppointmentsState],
  (appointmentsState) => appointmentsState.loading
)

export const selectAppointmentsError = createSelector(
  [selectAppointmentsState],
  (appointmentsState) => appointmentsState.error
)

export const selectAppointmentsFilters = createSelector(
  [selectAppointmentsState],
  (appointmentsState) => appointmentsState.filters
)

export const selectFilteredAppointments = createSelector(
  [selectAllAppointments, selectAppointmentsFilters],
  (appointments, filters) => {
    let filtered = [...appointments]

    if (filters.status) {
      filtered = filtered.filter(appointment =>
        appointment.status === filters.status
      )
    }

    if (filters.date) {
      filtered = filtered.filter(appointment =>
        appointment.date === filters.date
      )
    }

    return filtered
  }
)

export const selectAppointmentsStats = createSelector(
  [selectAllAppointments],
  (appointments) => {
    const stats = {
      total: appointments.length,
      planned: 0,
      inProgress: 0,
      completed: 0,
    }

    appointments.forEach(appointment => {
      if (appointment.status === 'Запланировано') {
        stats.planned++
      } else if (appointment.status === 'В процессе') {
        stats.inProgress++
      } else if (appointment.status === 'Завершено') {
        stats.completed++
      }
    })

    return stats
  }
)


