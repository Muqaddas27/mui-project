"use client";

import { Card, CardContent, Box, Typography, Avatar, Chip } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export default function AppointmentRequests({ appointmentRequests }) {
  return (
    <Box>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Appointment Request</Typography>
        <Box sx={{ display: "flex", color: '#1e88e5', gap: 1.5 }}>
          <Typography>View All</Typography>
          <ArrowForwardIosIcon sx={{ fontSize: 14, marginTop: 0.6 }} />
        </Box>
      </Box>
      <Card sx={{ backgroundColor: 'white', height: '92%', display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5, mt: 2 }}>
            {appointmentRequests.map((request) => (
              <Box key={request.id} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar src={request.avatar} sx={{ width: 40, height: 40 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" fontWeight="bold" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {request.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'gray' }}>
                    {request.info}
                  </Typography>
                </Box>
                {(request.id === 6 || request.id === 7) ? (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Box sx={{
                      width: 25,
                      height: 25,
                      borderRadius: '20%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#c62828',
                      border: '2px solid #c62828'
                    }}>
                      <CloseIcon sx={{ fontSize: '1rem' }} />
                    </Box>
                    <Box sx={{
                      width: 25,
                      height: 25,
                      borderRadius: '20%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#8b7fbf',
                      border: '2px solid #8b7fbf'
                    }}>
                      <CheckIcon sx={{ fontSize: '1rem' }} />
                    </Box>
                  </Box>
                ) : (
                  <Chip
                    label={request.status}
                    size="small"
                    sx={{ height: 24, width: 76, backgroundColor: request.status === 'Confirmed' ? '#ede9f6' : '#ffebee', color: request.status === 'Confirmed' ? '#8b7fbf' : '#c62828', fontSize: '0.7rem', fontWeight: 'bold', borderRadius: '4px' }}
                  />
                )}
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
