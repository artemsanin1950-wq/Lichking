import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchAppointments, fetchAppointment, createAppointment, updateAppointment, deleteAppointment } from '../../../shared/api/appointments'

export const loadAppointments = createAsyncThunk(
  'appointments/loadAppointments',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchAppointments()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const loadAppointmentById = createAsyncThunk(
  'appointments/loadAppointmentById',
  async (appointmentId, { rejectWithValue }) => {
    try {
      const data = await fetchAppointment(appointmentId)
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const addAppointment = createAsyncThunk(
  'appointments/addAppointment',
  async (appointmentData, { rejectWithValue }) => {
    try {
      const data = await createAppointment(appointmentData)
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const editAppointment = createAsyncThunk(
  'appointments/editAppointment',
  async ({ id, ...appointmentData }, { rejectWithValue }) => {
    try {
      const data = await updateAppointment({ id, ...appointmentData })
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const removeAppointment = createAsyncThunk(
  'appointments/removeAppointment',
  async (appointmentId, { rejectWithValue }) => {
    try {
      await deleteAppointment(appointmentId)
      return appointmentId
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  items: [],
  selectedAppointment: null,
  loading: false,
  error: null,
  filters: {
    status: '',
    date: '',
  },
}

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    setSelectedAppointment: (state, action) => {
      state.selectedAppointment = action.payload
    },
    clearSelectedAppointment: (state) => {
      state.selectedAppointment = null
    },
    setStatusFilter: (state, action) => {
      state.filters.status = action.payload
    },
    setDateFilter: (state, action) => {
      state.filters.date = action.payload
    },
    clearFilters: (state) => {
      state.filters.status = ''
      state.filters.date = ''
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadAppointments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadAppointments.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(loadAppointments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(loadAppointmentById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadAppointmentById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedAppointment = action.payload
      })
      .addCase(loadAppointmentById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(addAppointment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addAppointment.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })
      .addCase(addAppointment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(editAppointment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(editAppointment.fulfilled, (state, action) => {
        state.loading = false
        const index = state.items.findIndex(a => a.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
        if (state.selectedAppointment?.id === action.payload.id) {
          state.selectedAppointment = action.payload
        }
      })
      .addCase(editAppointment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(removeAppointment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(removeAppointment.fulfilled, (state, action) => {
        state.loading = false
        state.items = state.items.filter(a => a.id !== action.payload)
        if (state.selectedAppointment?.id === action.payload) {
          state.selectedAppointment = null
        }
      })
      .addCase(removeAppointment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const {
  setSelectedAppointment,
  clearSelectedAppointment,
  setStatusFilter,
  setDateFilter,
  clearFilters,
  clearError,
} = appointmentsSlice.actions

export default appointmentsSlice.reducer


