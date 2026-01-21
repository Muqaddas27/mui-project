"use client";


import { useState } from 'react';
import { Card, CardContent, Box, Typography, Avatar, Button } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import dayjs from 'dayjs';

export default function TodayAppointments({ todayAppointments }) {
  // State for the start of the current week (Sunday)
  const [weekStart, setWeekStart] = useState(() => {
    const today = dayjs();
    return today.startOf('week');
  });

  // Get array of days for the current week
  const weekDays = Array.from({ length: 7 }, (_, i) => weekStart.add(i, 'day'));

  // Handlers for week navigation
  const handlePrevWeek = () => setWeekStart(weekStart.subtract(7, 'day'));
  const handleNextWeek = () => setWeekStart(weekStart.add(7, 'day'));

  const today = dayjs();

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1.1rem', mb: 2 }}>Today Appointments</Typography>
      </Box>
      <Card sx={{ backgroundColor: 'white', display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pb: 0 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {todayAppointments.map((appointment, index) => (
              <Box
                key={appointment.id}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  backgroundColor: index === 0 ? '#e6f3fe' : 'transparent',
                  borderRadius: index === 0 ? 3 : 0,
                  marginLeft: index === 0 ? '-16px' : 0,
                  marginRight: index === 0 ? '-16px' : 0,
                  paddingLeft: index === 0 ? '16px' : 0,
                  paddingRight: index === 0 ? '16px' : 0,
                  paddingY: index === 0 ? 1.5 : 0,
            

                }}
              >
                <Avatar src={appointment.avatar} sx={{ width: 40, height: 40 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" fontWeight="bold" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {appointment.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'gray' }}>
                    {appointment.role}
                  </Typography>
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'gray',
                    minWidth: 'fit-content',
                    fontWeight: 'normal',
                  }}
                >
                  {appointment.time}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ pt: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', marginLeft: 1.8 }}>
                {weekDays[0].format('DD MMM')} – {weekDays[6].format('DD MMM, YYYY')}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mb: 0.3 }}>
                <Box
                  sx={{ width: 18, height: 18, borderRadius: 1, backgroundColor: '#1e88e5', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  onClick={handlePrevWeek}
                >
                  <ArrowForwardIosIcon sx={{ fontSize: 12, transform: 'rotate(180deg)', color: 'white' }} />
                </Box>
                <Box
                  sx={{ width: 18, height: 18, borderRadius: 1, backgroundColor: '#1e88e5', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  onClick={handleNextWeek}
                >
                  <ArrowForwardIosIcon sx={{ fontSize: 12, color: 'white' }} />
                </Box>
              </Box>
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1, textAlign: 'center' }}>
              {weekDays.map((dateObj, idx) => {
                const isToday = dateObj.isSame(today, 'day');
                return (
                  <Box key={dateObj.format('ddDDMMYYYY')} sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box
                      sx={{
                        backgroundColor: isToday ? 'white' : 'transparent',
                        borderRadius: isToday ? 2 : 0,
                        boxShadow: isToday ? '0 4px 12px rgba(0,0,0,0.12)' : 'none',
                        py: isToday ? 1.5 : 0,
                        px: isToday ? 1 : 0,
                        width: isToday ? 44 : 'auto',
                        minHeight: 60,
                        marginTop: 1,
                      }}
                    >
                      <Typography variant="caption" sx={{ color: '#9e9e9e', marginTop: isToday ? 0 : 2, fontWeight: isToday ? 'bold' : 'medium', display: 'block' }}>
                        {dateObj.format('dd')[0]}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 3 }}>
                        <Typography sx={{ color: '#424242', fontWeight: isToday ? 'bold' : 'medium' }}>{dateObj.format('D')}</Typography>
                      </Box>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </CardContent>
        <Box sx={{ p: 3, paddingLeft: 5, paddingRight: 5, backgroundColor: '#1b2433', color: 'white', marginTop: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '5px 5px 0 0' }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>Next Week</Typography>
            <Typography variant="body2" sx={{ color: '#cbd5e1' }}>Upcoming Schedules-2</Typography>
          </Box>
          <Button variant="contained" sx={{ backgroundColor: '#7a6efe', textTransform: 'none', borderRadius: 2, px: 3, boxShadow: 'none' }}>
            Open
          </Button>
        </Box>
      </Card>
    </Box>
  );
}
