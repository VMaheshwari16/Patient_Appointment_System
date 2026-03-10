import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  appointments: [
    {
      id: '1',
      patientName: 'Sarah Johnson',
      doctorName: 'Dr. Emily Chen',
      date: '2026-03-12',
      time: '09:00',
      status: 'Confirmed',
    },
    {
      id: '2',
      patientName: 'Michael Torres',
      doctorName: 'Dr. James Patel',
      date: '2026-03-13',
      time: '11:30',
      status: 'Pending',
    },
    {
      id: '3',
      patientName: 'Linda Park',
      doctorName: 'Dr. Emily Chen',
      date: '2026-03-10',
      time: '14:00',
      status: 'Completed',
    },
    {
      id: '4',
      patientName: 'David Kim',
      doctorName: 'Dr. Anna Moore',
      date: '2026-03-15',
      time: '10:00',
      status: 'Pending',
    },
    {
      id: '5',
      patientName: 'Rachel Green',
      doctorName: 'Dr. James Patel',
      date: '2026-03-16',
      time: '13:00',
      status: 'Confirmed',
    },
  ],
  filter: 'All',
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addAppointment: (state, action) => {
      state.appointments.push({ ...action.payload, id: Date.now().toString() });
    },
    updateAppointmentStatus: (state, action) => {
      const { id, status } = action.payload;
      const appt = state.appointments.find((a) => a.id === id);
      if (appt) appt.status = status;
    },
    deleteAppointment: (state, action) => {
      state.appointments = state.appointments.filter((a) => a.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addAppointment, updateAppointmentStatus, deleteAppointment, setFilter } =
  appointmentsSlice.actions;

export const selectAllAppointments = (state) => state.appointments.appointments;
export const selectFilter = (state) => state.appointments.filter;
export const selectFilteredAppointments = (state) => {
  const { appointments, filter } = state.appointments;
  if (filter === 'All') return appointments;
  return appointments.filter((a) => a.status === filter);
};

export default appointmentsSlice.reducer;
