"use client";

import React from 'react'
import { NotificationsNone, Search } from "@mui/icons-material";
import { AppBar, Avatar, Box, Button, InputBase, Toolbar, Typography } from "@mui/material";
import { grey } from '@mui/material/colors';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import Badge from '@mui/material/Badge';

const Navbar = () => {
  return (
    <>
       <AppBar position="static"  sx={{bgcolor:"white", color:"black", boxShadow:"none", paddingY:3, paddingLeft:0 ,marginLeft:{xs:0, md:'240px'}, width:{xs:'100%', md:'calc(100% - 240px)'}, bgcolor: '#f5f5f5'}}>
   <Toolbar sx={{display:"flex", justifyContent:"space-between", flexWrap: {xs: 'wrap', md: 'nowrap'}}}>
    
    <Box flexGrow={10} sx={{display:"flex", width: {xs: '100%', md: 'auto'} }}>
      <InputBase fullWidth placeholder="Search Appointment, Patient or etc" startAdornment={<Search sx={{color:grey[500], height:28}}/>} sx={{'& ::placeholder': {color: grey[500], opacity: 1}}}>
      </InputBase >
    </Box>
    <Box sx={{display:"flex", gap:1, alignItems:"center",color: 'action.active'}}>
        <HelpOutlineIcon sx={{height:21, width:35}}/>
        <Badge color="error" variant="dot">
          <NotificationsNone sx={{height:25, width:35}}/>
        </Badge>
        <Avatar sx={{marginLeft:2}} alt="User Avatar" src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
      
    </Box>
   <Box sx={{marginLeft:2, display: {xs: 'none', sm: 'block'}}}>
     <Typography sx={{font:"bold"}}>
        Stophen Conely
      </Typography>
      <Typography  sx={{ color: 'action.active' }}>
        Cardiologist
      </Typography>
   </Box>
   

</Toolbar>
</AppBar>
    </>
  )
}

export default Navbar
