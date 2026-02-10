import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchPatients, fetchPatient, createPatient, updatePatient, deletePatient } from '../../../shared/api/patients'

export const loadPatients = createAsyncThunk(
  'patients/loadPatients',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchPatients()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const loadPatientById = createAsyncThunk(
  'patients/loadPatientById',
  async (patientId, { rejectWithValue }) => {
    try {
      const data = await fetchPatient(patientId)
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const addPatient = createAsyncThunk(
  'patients/addPatient',
  async (patientData, { rejectWithValue }) => {
    try {
      const data = await createPatient(patientData)
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const editPatient = createAsyncThunk(
  'patients/editPatient',
  async ({ id, ...patientData }, { rejectWithValue }) => {
    try {
      const data = await updatePatient({ id, ...patientData })
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const removePatient = createAsyncThunk(
  'patients/removePatient',
  async (patientId, { rejectWithValue }) => {
    try {
      await deletePatient(patientId)
      return patientId
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  items: [],
  selectedPatient: null,
  loading: false,
  error: null,
  filters: {
    search: '',
    city: '',
  },
}

const patientsSlice = createSlice({
  name: 'patients',
  initialState,
  reducers: {
    setSelectedPatient: (state, action) => {
      state.selectedPatient = action.payload
    },
    clearSelectedPatient: (state) => {
      state.selectedPatient = null
    },
    setSearchFilter: (state, action) => {
      state.filters.search = action.payload
    },
    setCityFilter: (state, action) => {
      state.filters.city = action.payload
    },
    clearFilters: (state) => {
      state.filters.search = ''
      state.filters.city = ''
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadPatients.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadPatients.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(loadPatients.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(loadPatientById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadPatientById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedPatient = action.payload
      })
      .addCase(loadPatientById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(addPatient.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addPatient.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })
      .addCase(addPatient.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(editPatient.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(editPatient.fulfilled, (state, action) => {
        state.loading = false
        const index = state.items.findIndex(p => p.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
        if (state.selectedPatient?.id === action.payload.id) {
          state.selectedPatient = action.payload
        }
      })
      .addCase(editPatient.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(removePatient.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(removePatient.fulfilled, (state, action) => {
        state.loading = false
        state.items = state.items.filter(p => p.id !== action.payload)
        if (state.selectedPatient?.id === action.payload) {
          state.selectedPatient = null
        }
      })
      .addCase(removePatient.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const {
  setSelectedPatient,
  clearSelectedPatient,
  setSearchFilter,
  setCityFilter,
  clearFilters,
  clearError,
} = patientsSlice.actions

export default patientsSlice.reducer


