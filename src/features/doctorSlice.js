import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  doctors: [
    { id: 'd1', name: 'Dr. Emily Chen', specialty: 'Cardiologist', avatar: '👩‍⚕️' },
    { id: 'd2', name: 'Dr. James Patel', specialty: 'Neurologist', avatar: '👨‍⚕️' },
    { id: 'd3', name: 'Dr. Anna Moore', specialty: 'Dermatologist', avatar: '👩‍⚕️' },
  ],
};

const doctorSlice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {},
});

export const selectAllDoctors = (state) => state.doctors.doctors;
export const selectDoctorAppointmentCounts = (state) => {
  const appointments = state.appointments.appointments;
  return state.doctors.doctors.map((doc) => ({
    ...doc,
    total: appointments.filter((a) => a.doctorName === doc.name).length,
    upcoming: appointments.filter(
      (a) => a.doctorName === doc.name && (a.status === 'Pending' || a.status === 'Confirmed')
    ).length,
  }));
};

export default doctorSlice.reducer;
