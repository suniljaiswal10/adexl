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
import EngineeringIcon from "@mui/icons-material/Engineering";
import BuildIcon from "@mui/icons-material/Build";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import UpdateIcon from "@mui/icons-material/Update";

function AMC() {
  const services = [
    {
      title: "Preventive Maintenance",
      description:
        "Regular inspections and maintenance activities to ensure optimum performance and minimize unexpected failures.",
      icon: <EngineeringIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "Fault Detection & Troubleshooting",
      description:
        "Quick identification and resolution of system issues to reduce downtime and maintain operational efficiency.",
      icon: <BuildIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "Software Updates & Configuration",
      description:
        "Periodic updates and configuration support to keep your systems secure and up-to-date.",
      icon: <UpdateIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "Priority Technical Support",
      description:
        "Dedicated support and emergency assistance whenever you need immediate attention.",
      icon: <SupportAgentIcon color="primary" sx={{ fontSize: 40 }} />,
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#f5f7fa", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight="bold" color="primary">
            Annual Maintenance Contract (AMC)
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            mt={2}
            sx={{ maxWidth: 900, mx: "auto" }}
          >
            Comprehensive maintenance solutions designed to ensure the
            reliability, performance, and longevity of your systems and
            equipment.
          </Typography>
        </Box>

        {/* About AMC */}
        <Paper elevation={3} sx={{ p: 5, borderRadius: 3, mb: 6 }}>
          <Typography variant="h4" fontWeight={600} mb={3}>
            Comprehensive Maintenance Solutions
          </Typography>

          <Typography color="text.secondary" lineHeight={2}>
            Our Annual Maintenance Contract (AMC) services are designed to
            ensure the continuous performance, reliability, and longevity of
            your systems and equipment. Through regular inspections, preventive
            maintenance, and timely support, we help minimize downtime and
            maximize operational efficiency.
          </Typography>

          <Typography color="text.secondary" lineHeight={2} mt={3}>
            We provide comprehensive maintenance solutions for various systems,
            including Fire Alarm Systems, CCTV Surveillance Systems, Public
            Address Systems, Networking Infrastructure, and other security and
            communication solutions.
          </Typography>
        </Paper>

        {/* Services */}
        <Grid container spacing={4}>
          {services.map((service, index) => (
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
            Our AMC Services Include
          </Typography>

          <Typography color="text.secondary" lineHeight={2}>
            • Preventive Maintenance and Periodic Inspections
            <br />
            • System Health Checks and Performance Optimization
            <br />
            • Fault Detection and Troubleshooting
            <br />
            • Software Updates and Configuration Support
            <br />
            • Emergency Breakdown Assistance
            <br />
            • Replacement Recommendations and Technical Guidance
            <br />• Priority Customer Support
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
            With our experienced service team and proactive maintenance
            approach, we ensure that your critical systems remain operational,
            secure, and compliant with industry standards. Our commitment is to
            provide reliable support and peace of mind, allowing you to focus on
            your core business activities.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default AMC;
