import React from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { GlobalStyle, PageWrapper, Main, Divider } from './styles';
import Navbar from './components/Navbar';
import AddAppointmentForm from './components/AddAppointmentForm';
import AppointmentList from './components/AppointmentList';
import DoctorOverview from './components/DoctorOverview';

function AppContent() {
  return (
    <PageWrapper>
      <GlobalStyle />
      <Navbar />
      <Main>
        <DoctorOverview />
        <Divider />
        <AddAppointmentForm />
        <AppointmentList />
      </Main>
    </PageWrapper>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
