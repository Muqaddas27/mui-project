"use client";

import { Card, CardContent, Box, Typography } from "@mui/material";

export default function StatsCards({ cards }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(4, minmax(0, 1fr))",
        },
        gap: 2,
        mt: 4,
      }}
    >
      {cards.map((card, index) => (
        <Card
          key={index}
          sx={{
            backgroundColor: card.color,
            color: "white",
             height: "100%",
 paddingY:1,
            borderRadius: 3,
            boxShadow: "none",
            alignItems: "center",
        
          
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2.5,
              py: 3,
            }}
          >
         
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(255, 255, 255, 0.18)",
                    marginLeft: 1.2
              }}
            >
              <card.Icon sx={{ color: "white", fontSize: 30 }} />
            </Box>

        
            <Box>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, lineHeight: 1.2 }}
              >
                {card.title}
              </Typography>
              <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                {card.description}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
