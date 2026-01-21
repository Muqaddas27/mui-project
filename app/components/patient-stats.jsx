"use client";

import { Card, CardContent, Box, Typography, Grid } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

export default function PatientStats({ patientStats }) {
  const confirmedStatusColor = '#8b7fbf';

  return (
    <Box>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Patients</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, paddingX: 2, paddingY: 0.5, color: 'gray', backgroundColor: '#ffffff', borderRadius: 1 }}>
          <Typography variant="caption">2020</Typography>
          <KeyboardArrowDownIcon fontSize="small" sx={{ color: 'gray' }} />
        </Box>
      </Box>
      <Card>
        <CardContent sx={{ p: 2 }}>
          <Grid container spacing={0.4}>
            {patientStats.map((stat) => (
              <Grid item xs={12} key={stat.id}>
                <Box sx={{ display: 'flex', alignItems: 'center', borderRadius: 2, paddingY:2.5, paddingX:1.3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: stat.id === 'new' ? '#e9f6fe' : '#fef6e4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <PeopleIcon sx={{ fontSize: 28, color: stat.id === 'new' ? '#8acef2' : '#f6cb6d' }} />
                    </Box>
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Typography sx={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#000000', lineHeight: 1.1 }}>
                          {stat.value}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 'bold' }}>
                          {stat.direction === 'up' ? (
                            <TrendingUpIcon sx={{ fontSize: 16, color: '#8b7fbf' }} />
                          ) : (
                            <TrendingUpIcon sx={{ fontSize: 16, color: '#8b7fbf' }} />
                          )}
                          <Typography variant="caption" sx={{ fontWeight: 'bold', color: '#8b7fbf' }}>{stat.trend}</Typography>
                        </Box>
                      </Box>
                      <Typography variant="caption" sx={{ color: 'gray' }}>{stat.label}</Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
