import { useSelector, useDispatch } from 'react-redux'
import {
  selectAllPatients,
  selectSelectedPatient,
  selectPatientsLoading,
  selectPatientsError,
  selectFilteredPatients,
  selectPatientsFilters,
} from '../selectors/patientsSelectors'
import {
  loadPatients,
  loadPatientById,
  addPatient,
  editPatient,
  removePatient,
  setSelectedPatient,
  clearSelectedPatient,
  setSearchFilter,
  setCityFilter,
  clearFilters,
  clearError,
} from '../slices/patientsSlice'

export const usePatients = () => {
  const dispatch = useDispatch()
  const patients = useSelector(selectAllPatients)
  const selectedPatient = useSelector(selectSelectedPatient)
  const loading = useSelector(selectPatientsLoading)
  const error = useSelector(selectPatientsError)
  const filteredPatients = useSelector(selectFilteredPatients)
  const filters = useSelector(selectPatientsFilters)

  return {
    patients,
    filteredPatients,
    selectedPatient,
    loading,
    error,
    filters,
    loadPatients: () => dispatch(loadPatients()),
    loadPatientById: (id) => dispatch(loadPatientById(id)),
    addPatient: (data) => dispatch(addPatient(data)),
    editPatient: (data) => dispatch(editPatient(data)),
    removePatient: (id) => dispatch(removePatient(id)),
    setSelectedPatient: (patient) => dispatch(setSelectedPatient(patient)),
    clearSelectedPatient: () => dispatch(clearSelectedPatient()),
    setSearchFilter: (search) => dispatch(setSearchFilter(search)),
    setCityFilter: (city) => dispatch(setCityFilter(city)),
    clearFilters: () => dispatch(clearFilters()),
    clearError: () => dispatch(clearError()),
  }
}


