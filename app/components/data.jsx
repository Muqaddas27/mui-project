"use client";

import { Box, Typography } from '@mui/material';
import AppointmentIcon from '@mui/icons-material/EventNote';
import PeopleIcon from '@mui/icons-material/People';
import VideocamIcon from '@mui/icons-material/Videocam';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import StatsCards from './stats-cards';
import AppointmentRequests from './appointment-requests';
import PatientStats from './patient-stats';
import GenderChart from './gender-chart';
import TodayAppointments from './today-appointments';

export default function DataCards() {
  const cards = [
    { Icon: AppointmentIcon, title: '24.4k', description: 'Appointments', color: '#7a6efd' },
    { Icon: PeopleIcon, title: '166.3k', description: 'Total Patient', color: '#ff5363' },
    { Icon: MedicalServicesIcon, title: '53.8k', description: 'Clinic Consulting', color: '#ffa901' },
    { Icon: VideocamIcon, title: '28.0k', description: 'Video Consulting', color: '#24a8fa' }
  ];

  const appointmentRequests = [
    { id: 1, name: 'Bogdan Krivenchenko', info: '45 Male, 12 April 9:30', status: 'Declined', avatar: 'https://i.pravatar.cc/150?img=1' },
    { id: 2, name: 'Jenny Wilson', info: 'Female, 25 April 10:30 AM', status: 'Confirmed', avatar: 'https://i.pravatar.cc/150?img=5' },
    { id: 3, name: 'Dianne Russell', info: 'Male, 45 Today 14:30 PM', status: 'Confirmed', avatar: 'https://i.pravatar.cc/150?img=9' },
    { id: 4, name: 'Annette Black', info: 'Male, 45 Today 14:30 PM', status: 'Declined', avatar: 'https://i.pravatar.cc/150?img=13' },
    { id: 5, name: 'Angelina Jully', info: 'Male, 45 Today 14:30 PM', status: 'Confirmed', avatar: 'https://i.pravatar.cc/150?img=17' },
    { id: 6, name: 'Esther Howard', info: 'Male, 45 April 14:30 PM', status: 'Confirmed', avatar: 'https://i.pravatar.cc/150?img=21' },
    { id: 7, name: 'Robert Fox', info: 'Male, 45 April 14:30 PM', status: 'Declined', avatar: 'https://i.pravatar.cc/150?img=25' }
  ];

  const todayAppointments = [
    { id: 1, name: 'Jhon Smith', role: 'Video Consulting', avatar: 'https://i.pravatar.cc/150?img=33', time: 'Ongoing' },
    { id: 2, name: 'Frank Murray', role: 'Video Consulting', avatar: 'https://i.pravatar.cc/150?img=37', time: '10:25' },
    { id: 3, name: 'Ella Lucia', role: 'Emergency', avatar: 'https://i.pravatar.cc/150?img=41', time: '11:30' },
    { id: 4, name: 'Alyssa Dehn', role: 'Clinic Consulting', avatar: 'https://i.pravatar.cc/150?img=45', time: '12:20' }
  ];

  const patientStats = [
    { id: 'new', icon: <PeopleIcon sx={{ color: 'bold', fontSize: 28 }} />, label: 'New Patient', value: '24.4k', trend: '15%', trendColor: '#2e7d32', direction: 'up' },
    { id: 'old', icon: <PeopleIcon sx={{ color: '#ff9800', fontSize: 28 }} />, label: 'Old Patient', value: '166.3k', trend: '15%', trendColor: '#c62828', direction: 'down' }
  ];

  return (
    <Box sx={{ marginLeft: { xs: 0, md: '240px' }, p: { xs: 2, md: 4 } }}>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Welcome, Dr. Stephen
        </Typography>
        <Typography variant="subtitle1" sx={{ marginTop: 1, color: 'gray' }}>
          Have a nice day at great work
        </Typography>
      </Box>

      <StatsCards cards={cards} />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: '1fr 300px 1fr'
          },
          gap: 4,
          mt: 7
        }}
      >
        <AppointmentRequests appointmentRequests={appointmentRequests} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <PatientStats patientStats={patientStats} />
          <GenderChart />
        </Box>

        <TodayAppointments todayAppointments={todayAppointments} />
      </Box>
    </Box>
  );
}