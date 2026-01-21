"use client";

import { Box, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar, IconButton } from "@mui/material";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const RecentPatients = () => {
    const recentPatients = [
        { id: 1, name: 'Deveon Lane', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', visitId: 'OPD-2345', date: '5/7/21', gender: 'Male', disease: 'Diabetes', status: 'Out-Patient' },
        { id: 2, name: 'Albert Flores', avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', visitId: 'IPD-2424', date: '5/7/21', gender: 'Male', disease: 'Diabetes', status: 'Out-Patient' },
        { id: 3, name: 'Ella Lucia', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', visitId: 'OPD-2345', date: '8/15/21', gender: 'Male', disease: 'Diabetes', status: 'Out-Patient' },
        { id: 4, name: 'Albert Flores', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', visitId: 'IPD-2424', date: '8/30/21', gender: 'Male', disease: 'Diabetes', status: 'Out-Patient' }
    ];

    return (
        <Box sx={{ marginLeft: { xs: 0, md: '240px' }, p: { xs: 2, md: 4 } }}>
            <Box >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1}}>
                    <Typography variant="h6" fontWeight="bold">
                        Recent Patients
                    </Typography>
                    <Box sx={{display:"flex" , color: '#1e88e5', gap:1.5}}>
                        <Typography>View All</Typography>
                         <ArrowForwardIosIcon sx={{ fontSize: 14, marginTop:0.6 }} />
                    </Box>
                </Box>
                <TableContainer sx={{ borderRadius: 0, boxShadow: 'none', backgroundColor: 'transparent', padding: 0 }}>
                    <Table>
                        <TableHead >
                            <TableRow sx={{ 
                                display: 'flex',
                                backgroundColor: '#f5f5f5',
                                borderRadius: '4px',
                                border: '1px solid #e0e0e0',
                                marginBottom: '5px',
                                '& .MuiTableCell-root': {
                                    fontWeight: 'bold',
                                       color: '#757575', 
                                    flex: 1,
                                    border: 'none',
                                    padding: '16px 12px',
                                    marginLeft: '28px',
                              
                                    
                                }
                            }}>
                                <TableCell>Patient Name</TableCell>
                                <TableCell>Visit ID</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Gender</TableCell>
                                <TableCell>Diseases</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                            {recentPatients.map((patient, idx) => (
                                    <TableRow key={patient.id} sx={{ 
                                        display: 'flex',
                                        backgroundColor: '#fff',
                                        borderRadius: '4px',
                                        border: '1px solid #e0e0e0',
                                        '& .MuiTableCell-root': { 
                                            color: '#757575', 
                                            borderBottom: 'none',
                                            flex: 1,
                                            border: 'none',
                                            padding: '12px 12px',
                                            marginLeft: '12px'
                                        }
                                    }} >
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <Avatar src={patient.avatar} sx={{ width: 34, height: 34}} />
                                                {patient.name}
                                            </Box>
                                        </TableCell>
                                        <TableCell>{patient.visitId}</TableCell>
                                        <TableCell>{patient.date}</TableCell>
                                        <TableCell>{patient.gender}</TableCell>
                                        <TableCell>{patient.disease}</TableCell>
                                        <TableCell>
                                            {patient.status}
                                             <IconButton size="small"><MoreVertIcon sx={{ fontSize: '1rem' }} /></IconButton>
                                        </TableCell>
                                       
                                    </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>
        </Box>
    );
}

export default RecentPatients