"use client";

import { Card, CardContent, Box, Typography } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

export default function GenderChart() {
  return (
    <Box>
      <Box sx={{ mb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Gender</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, paddingX: 2, paddingY: 0.5, color: 'gray', backgroundColor: '#ffffff', borderRadius: 1 }}>
          <Typography variant="caption">2020</Typography>
          <KeyboardArrowDownIcon fontSize="small" sx={{ color: 'gray' }} />
        </Box>
      </Box>
      <Card>
        <CardContent sx={{ textAlign: 'center', p: 4 }}>
          <Box sx={{ width: 125, height: 125, mx: 'auto', position: 'relative' }}>
            <svg width="100%" height="100%" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#7a6efe"
                strokeWidth="16"
                strokeDasharray="75.40 175.93"
                transform="rotate(-90 50 50)"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#23a8fa"
                strokeWidth="16"
                strokeDasharray="62.83 188.50"
                transform="rotate(18 50 50)"
              />

              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#ffa800"
                strokeWidth="16"
                strokeDasharray="113.10 138.23"
                transform="rotate(108 50 50)"
              />
            </svg>
          </Box>

          <Box sx={{ mt: 3, display: "flex", justifyContent: "space-around", gap: 3, px: 1 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box sx={{ width: 10, height: 10, backgroundColor: '#ffa800', borderRadius: '50%' }} />
                <Typography variant="caption" sx={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Male</Typography>
              </Box>
              <Typography variant="caption" sx={{ fontSize: '0.85rem', color: '#333', marginLeft: 2 }}>45%</Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box sx={{ width: 10, height: 10, backgroundColor: '#7a6efe', borderRadius: '50%' }} />
                <Typography variant="caption" sx={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Female</Typography>
              </Box>
              <Typography variant="caption" sx={{ fontSize: '0.85rem', color: '#333', marginLeft: 2 }}>30%</Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box sx={{ width: 10, height: 10, backgroundColor: '#23a8fa', borderRadius: '50%' }} />
                <Typography variant="caption" sx={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Child</Typography>
              </Box>
              <Typography variant="caption" sx={{ fontSize: '0.85rem', color: '#333', marginLeft: 2 }}>25%</Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
