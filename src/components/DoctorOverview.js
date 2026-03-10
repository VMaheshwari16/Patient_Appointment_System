import React from 'react';
import { useSelector } from 'react-redux';
import { selectDoctorAppointmentCounts } from '../features/doctorSlice';
import { selectAllAppointments } from '../features/appointmentsSlice';
import {
  OverviewSection,
  SectionTitle,
  StatsOverview,
  OverviewCard,
  OverviewNum,
  OverviewLabel,
  DoctorGrid,
  DoctorCard,
  DoctorTop,
  DoctorAvatar,
  DoctorInfo,
  DoctorName,
  Specialty,
  StatsRow,
  StatBox,
  StatNum,
  StatLabel,
  DoctorMessage,
} from '../styles';

const OVERVIEW_STATS = [
  { label: 'Total',     from: '#0f4c75', to: '#1b6ca8', shadow: 'rgba(15,76,117,0.3)',  key: 'total'     },
  { label: 'Pending',   from: '#b45309', to: '#d97706', shadow: 'rgba(180,83,9,0.3)',   key: 'pending'   },
  { label: 'Confirmed', from: '#15803d', to: '#16a34a', shadow: 'rgba(21,128,61,0.3)',  key: 'confirmed' },
  { label: 'Completed', from: '#0369a1', to: '#0284c7', shadow: 'rgba(3,105,161,0.3)',  key: 'completed' },
];

const DoctorOverview = () => {
  const doctors = useSelector(selectDoctorAppointmentCounts);
  const all = useSelector(selectAllAppointments);

  const counts = {
    total:     all.length,
    pending:   all.filter((a) => a.status === 'Pending').length,
    confirmed: all.filter((a) => a.status === 'Confirmed').length,
    completed: all.filter((a) => a.status === 'Completed').length,
  };

  return (
    <OverviewSection>
      <SectionTitle>📊 Overview Dashboard</SectionTitle>

      <StatsOverview>
        {OVERVIEW_STATS.map(({ label, from, to, shadow, key }, i) => (
          <OverviewCard key={label} from={from} to={to} shadow={shadow} index={i}>
            <OverviewNum>{counts[key]}</OverviewNum>
            <OverviewLabel>{label}</OverviewLabel>
          </OverviewCard>
        ))}
      </StatsOverview>

      <SectionTitle>👨‍⚕️ Doctor Overview</SectionTitle>
      <DoctorGrid>
        {doctors.map((doc, i) => (
          <DoctorCard key={doc.id} index={i}>
            <DoctorTop>
              <DoctorAvatar>{doc.avatar}</DoctorAvatar>
              <DoctorInfo>
                <DoctorName>{doc.name}</DoctorName>
                <Specialty>{doc.specialty}</Specialty>
              </DoctorInfo>
            </DoctorTop>

            <StatsRow>
              <StatBox bg="#f0f9ff" border="#bae6fd">
                <StatNum color="#0369a1">{doc.total}</StatNum>
                <StatLabel>Total</StatLabel>
              </StatBox>
              <StatBox bg="#f0fdf4" border="#bbf7d0">
                <StatNum color="#15803d">{doc.upcoming}</StatNum>
                <StatLabel>Upcoming</StatLabel>
              </StatBox>
            </StatsRow>

            <DoctorMessage>
              {doc.name.split(' ')[1]} has{' '}
              <strong>{doc.upcoming} upcoming</strong>{' '}
              appointment{doc.upcoming !== 1 ? 's' : ''}.
            </DoctorMessage>
          </DoctorCard>
        ))}
      </DoctorGrid>
    </OverviewSection>
  );
};

export default DoctorOverview;
