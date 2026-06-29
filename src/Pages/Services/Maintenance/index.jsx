import React from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

import BuildIcon from "@mui/icons-material/Build";
import EngineeringIcon from "@mui/icons-material/Engineering";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";

function Maintenance() {
  const maintenanceServices = [
    {
      title: "Preventive Maintenance",
      description:
        "Regular inspections and scheduled maintenance to ensure smooth operation and reduce unexpected failures.",
      icon: <EngineeringIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "Corrective Maintenance",
      description:
        "Timely diagnosis and repair of faults to minimize downtime and restore system performance.",
      icon: <BuildIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "Technical Support",
      description:
        "Dedicated support from experienced professionals to address your technical concerns and requirements.",
      icon: <SupportAgentIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "System Optimization",
      description:
        "Continuous monitoring and configuration improvements to maximize efficiency and reliability.",
      icon: <SettingsSuggestIcon color="primary" sx={{ fontSize: 40 }} />,
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#f5f7fa", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight="bold" color="primary">
            Maintenance Services
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            mt={2}
            sx={{ maxWidth: 900, mx: "auto" }}
          >
            Reliable maintenance solutions designed to keep your systems
            operating efficiently, securely, and with minimum downtime.
          </Typography>
        </Box>

        {/* Introduction */}
        <Paper elevation={3} sx={{ p: 5, borderRadius: 3, mb: 6 }}>
          <Typography variant="h4" fontWeight={600} mb={3}>
            Professional Maintenance Solutions
          </Typography>

          <Typography color="text.secondary" lineHeight={2}>
            Our maintenance services are focused on ensuring the long-term
            reliability and performance of your systems and infrastructure.
            Through periodic inspections, preventive maintenance, and rapid
            troubleshooting, we help businesses maintain uninterrupted
            operations and improve overall efficiency.
          </Typography>

          <Typography color="text.secondary" lineHeight={2} mt={3}>
            We provide maintenance support for Fire Alarm Systems, CCTV
            Surveillance Systems, Public Address Systems, Networking
            Infrastructure, and various security and communication solutions.
          </Typography>
        </Paper>

        {/* Services */}
        <Grid container spacing={4}>
          {maintenanceServices.map((service, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card
                elevation={3}
                sx={{
                  borderRadius: 3,
                  height: "100%",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >
                <CardContent>
                  {service.icon}

                  <Typography variant="h5" fontWeight={600} mt={2} mb={2}>
                    {service.title}
                  </Typography>

                  <Typography color="text.secondary" lineHeight={1.8}>
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Features */}
        <Paper elevation={3} sx={{ p: 5, borderRadius: 3, mt: 6 }}>
          <Typography variant="h4" fontWeight={600} mb={4}>
            Our Maintenance Services Include
          </Typography>

          <Typography color="text.secondary" lineHeight={2}>
            • Periodic Inspection and Health Checks
            <br />
            • Preventive and Corrective Maintenance
            <br />
            • Fault Diagnosis and Troubleshooting
            <br />
            • System Performance Optimization
            <br />
            • Software Updates and Configuration Support
            <br />
            • Emergency Breakdown Assistance
            <br />• Dedicated Technical Support
          </Typography>
        </Paper>

        {/* Commitment */}
        <Paper
          elevation={4}
          sx={{
            mt: 6,
            p: 5,
            borderRadius: 3,
            backgroundColor: "primary.main",
            color: "white",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight="bold" mb={3}>
            Our Commitment
          </Typography>

          <Typography lineHeight={2}>
            We are committed to providing dependable maintenance services that
            enhance system performance, reduce downtime, and ensure
            uninterrupted operations. Our experienced team is dedicated to
            delivering timely support and exceptional service to help your
            business succeed.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default Maintenance;
