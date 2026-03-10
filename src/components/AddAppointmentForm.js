import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAppointment } from '../features/appointmentsSlice';
import { selectAllDoctors } from '../features/doctorSlice';
import {
  FormCard,
  FormTitle,
  FormGrid,
  FieldGroup,
  Label,
  Input,
  FormSelect,
  SubmitRow,
  SubmitButton,
  SuccessToast,
} from '../styles';

const INITIAL = { patientName: '', doctorName: '', date: '', time: '', status: 'Pending' };

const AddAppointmentForm = () => {
  const dispatch = useDispatch();
  const doctors = useSelector(selectAllDoctors);
  const [form, setForm] = useState(INITIAL);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.patientName || !form.doctorName || !form.date || !form.time) return;
    dispatch(addAppointment(form));
    setForm(INITIAL);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <FormCard>
      <FormTitle>➕ Schedule Appointment</FormTitle>
      <FormGrid>
        <FieldGroup>
          <Label>Patient Name</Label>
          <Input
            name="patientName"
            value={form.patientName}
            onChange={handleChange}
            placeholder="Full name"
          />
        </FieldGroup>
        <FieldGroup>
          <Label>Assigned Doctor</Label>
          <FormSelect name="doctorName" value={form.doctorName} onChange={handleChange}>
            <option value="">Select doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>
            ))}
          </FormSelect>
        </FieldGroup>
        <FieldGroup>
          <Label>Date</Label>
          <Input type="date" name="date" value={form.date} onChange={handleChange} />
        </FieldGroup>
        <FieldGroup>
          <Label>Time</Label>
          <Input type="time" name="time" value={form.time} onChange={handleChange} />
        </FieldGroup>
        <FieldGroup>
          <Label>Initial Status</Label>
          <FormSelect name="status" value={form.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
          </FormSelect>
        </FieldGroup>
      </FormGrid>
      <SubmitRow>
        <SubmitButton onClick={handleSubmit}>
          ✓ Book Appointment
        </SubmitButton>
      </SubmitRow>
      {success && (
        <SuccessToast>✅ Appointment successfully scheduled!</SuccessToast>
      )}
    </FormCard>
  );
};

export default AddAppointmentForm;
