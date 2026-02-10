import { useSelector, useDispatch } from 'react-redux'
import {
  selectAllAppointments,
  selectSelectedAppointment,
  selectAppointmentsLoading,
  selectAppointmentsError,
  selectFilteredAppointments,
  selectAppointmentsStats,
  selectAppointmentsFilters,
} from '../selectors/appointmentsSelectors'
import {
  loadAppointments,
  loadAppointmentById,
  addAppointment,
  editAppointment,
  removeAppointment,
  setSelectedAppointment,
  clearSelectedAppointment,
  setStatusFilter,
  setDateFilter,
  clearFilters,
  clearError,
} from '../slices/appointmentsSlice'

export const useAppointments = () => {
  const dispatch = useDispatch()
  const appointments = useSelector(selectAllAppointments)
  const filteredAppointments = useSelector(selectFilteredAppointments)
  const selectedAppointment = useSelector(selectSelectedAppointment)
  const loading = useSelector(selectAppointmentsLoading)
  const error = useSelector(selectAppointmentsError)
  const stats = useSelector(selectAppointmentsStats)
  const filters = useSelector(selectAppointmentsFilters)

  return {
    appointments,
    filteredAppointments,
    selectedAppointment,
    loading,
    error,
    stats,
    filters,
    loadAppointments: () => dispatch(loadAppointments()),
    loadAppointmentById: (id) => dispatch(loadAppointmentById(id)),
    addAppointment: (data) => dispatch(addAppointment(data)),
    editAppointment: (data) => dispatch(editAppointment(data)),
    removeAppointment: (id) => dispatch(removeAppointment(id)),
    setSelectedAppointment: (appointment) => dispatch(setSelectedAppointment(appointment)),
    clearSelectedAppointment: () => dispatch(clearSelectedAppointment()),
    setStatusFilter: (status) => dispatch(setStatusFilter(status)),
    setDateFilter: (date) => dispatch(setDateFilter(date)),
    clearFilters: () => dispatch(clearFilters()),
    clearError: () => dispatch(clearError()),
  }
}


