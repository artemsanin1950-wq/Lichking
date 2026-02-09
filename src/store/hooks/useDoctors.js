import { useSelector, useDispatch } from 'react-redux'
import {
  selectAllDoctors,
  selectSelectedDoctor,
  selectDoctorsLoading,
  selectDoctorsError,
} from '../selectors/doctorsSelectors'
import {
  loadDoctors,
  loadDoctorById,
  setSelectedDoctor,
  clearSelectedDoctor,
  clearError,
} from '../slices/doctorsSlice'

export const useDoctors = () => {
  const dispatch = useDispatch()
  const doctors = useSelector(selectAllDoctors)
  const selectedDoctor = useSelector(selectSelectedDoctor)
  const loading = useSelector(selectDoctorsLoading)
  const error = useSelector(selectDoctorsError)

  return {
    doctors,
    selectedDoctor,
    loading,
    error,
    loadDoctors: () => dispatch(loadDoctors()),
    loadDoctorById: (id) => dispatch(loadDoctorById(id)),
    setSelectedDoctor: (doctor) => dispatch(setSelectedDoctor(doctor)),
    clearSelectedDoctor: () => dispatch(clearSelectedDoctor()),
    clearError: () => dispatch(clearError()),
  }
}


