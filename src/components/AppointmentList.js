import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectFilteredAppointments,
  selectFilter,
  setFilter,
  updateAppointmentStatus,
  deleteAppointment,
} from '../features/appointmentsSlice';
import {
  ListSection,
  ListHeader,
  ListTitle,
  CountBadge,
  FilterRow,
  FilterBtn,
  Table,
  TableHead,
  HeadCell,
  TableBody,
  Row,
  Cell,
  PatientName,
  DoctorNameCell,
  DateTime,
  StatusBadge,
  ActionRow,
  IconBtn,
  SelectStatus,
  EmptyState,
  EmptyIcon,
} from '../styles';

const FILTERS = [
  { label: 'All',       color: '#1b6ca8' },
  { label: 'Pending',   color: '#ca8a04' },
  { label: 'Confirmed', color: '#16a34a' },
  { label: 'Completed', color: '#0284c7' },
];

const statusDots = { Pending: '🟡', Confirmed: '🟢', Completed: '🔵' };

const AppointmentList = () => {
  const dispatch = useDispatch();
  const appointments = useSelector(selectFilteredAppointments);
  const filter = useSelector(selectFilter);

  const handleStatusChange = (id, status) => {
    dispatch(updateAppointmentStatus({ id, status }));
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this appointment?')) {
      dispatch(deleteAppointment(id));
    }
  };

  return (
    <ListSection>
      <ListHeader>
        <ListTitle>
          📋 Appointments
          <CountBadge>{appointments.length}</CountBadge>
        </ListTitle>
        <FilterRow>
          {FILTERS.map(({ label, color }) => (
            <FilterBtn
              key={label}
              active={filter === label}
              color={color}
              onClick={() => dispatch(setFilter(label))}
            >
              {label}
            </FilterBtn>
          ))}
        </FilterRow>
      </ListHeader>

      <Table>
        <TableHead>
          <HeadCell>Patient</HeadCell>
          <HeadCell>Doctor</HeadCell>
          <HeadCell>Date</HeadCell>
          <HeadCell>Time</HeadCell>
          <HeadCell>Status</HeadCell>
          <HeadCell>Actions</HeadCell>
        </TableHead>
        <TableBody>
          {appointments.length === 0 ? (
            <EmptyState>
              <EmptyIcon>🗒️</EmptyIcon>
              <strong>No appointments found</strong>
              <span>Try a different filter or add a new appointment.</span>
            </EmptyState>
          ) : (
            appointments.map((appt, index) => (
              <Row key={appt.id} index={index}>
                <PatientName>{appt.patientName}</PatientName>
                <DoctorNameCell>{appt.doctorName}</DoctorNameCell>
                <DateTime>
                  {new Date(appt.date).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric',
                  })}
                </DateTime>
                <DateTime>{appt.time}</DateTime>
                <Cell>
                  <StatusBadge status={appt.status}>
                    {statusDots[appt.status]} {appt.status}
                  </StatusBadge>
                </Cell>
                <Cell>
                  <ActionRow>
                    <SelectStatus
                      value={appt.status}
                      onChange={(e) => handleStatusChange(appt.id, e.target.value)}
                      title="Change status"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                    </SelectStatus>
                    <IconBtn
                      variant="delete"
                      onClick={() => handleDelete(appt.id)}
                      title="Delete"
                    >
                      🗑️
                    </IconBtn>
                  </ActionRow>
                </Cell>
              </Row>
            ))
          )}
        </TableBody>
      </Table>
    </ListSection>
  );
};

export default AppointmentList;
