"use client";

import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
} from "@mui/material";
import Image from "next/image";
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import PaymentIcon from '@mui/icons-material/Payment';
import MessageIcon from '@mui/icons-material/Message';
import BookIcon from '@mui/icons-material/Book';
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import AppointmentIcon from "@mui/icons-material/EventNote";
const drawerWidth = 240;

const arr = [
  {
    title: "Overview",
    icon: <DashboardIcon />,
  },
  {
    title: "Appointment",
    icon: <AppointmentIcon />,
  },
  {
    title: "My patients",
    icon: <PeopleIcon />,
  },
  {title:"Schedule Timing", icon:<AccessTimeFilledIcon/>},
  {title:"Payments", icon:<PaymentIcon/>},
  {
    title: "Messages",
    icon: <MessageIcon />
  },
  {
    title:"Blog",
    icon:<BookIcon/>
  },
  {
    title: "Settings",
    icon: <SettingsIcon />,
  }
];

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: 'none', md: 'block' },
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          
          
        },
      }}
    >
      <Box sx={{ padding: 2, paddingTop: 4, paddingLeft: 3, display: 'flex', alignItems: 'center', height: '88px' }}>
        <Image src="/logo-removebg-preview.png" alt="Logo" width={110} height={40} />
      </Box>
      <Box sx={{ overflow: "auto", marginTop: 8, "&:hover": { cursor: "pointer" } }}>
        <List>
            {arr.map((item, index) => (
              <ListItemButton
                key={index}
                sx={{
                  marginLeft: 2, marginRight: 2, marginTop: 1,
                  cursor: 'default',
                  '&:hover': {
                    backgroundColor: item.title === "Overview" ? 'black' : 'inherit',
                    color: item.title === "Overview" ? 'white' : 'inherit',
                  },
                  ...(item.title === "Overview" && {
                    backgroundColor: 'black',
                    color: 'white',
                    borderRadius: 2,
                    '& .MuiListItemIcon-root': {
                      color: 'white',
                    },
                  })
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.title} />
              </ListItemButton>
            ))}
        </List>




      </Box>
    </Drawer>
  );
}
