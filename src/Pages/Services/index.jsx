import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

const services = [
  {
    title: "Installation Services",
    path: "/services/installation",
  },
  {
    title: "Maintenance Services",
    path: "/services/maintenance",
  },
  {
    title: "Annual Maintenance Contracts (AMC)",
    path: "/services/amc",
  },
];

function Services() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" textAlign="center" mb={5}>
          Our Services
        </Typography>

        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Link to={service.path} style={{ textDecoration: "none" }}>
                <Card
                  sx={{
                    borderRadius: 3,
                    cursor: "pointer",
                    "&:hover": {
                      boxShadow: 8,
                    },
                  }}
                >
                  <CardContent>
                    <Typography variant="h6">{service.title}</Typography>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Services;
