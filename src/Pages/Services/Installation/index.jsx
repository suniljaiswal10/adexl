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
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import EngineeringIcon from "@mui/icons-material/Engineering";
import VerifiedIcon from "@mui/icons-material/Verified";

function Installation() {
  const services = [
    {
      title: "Site Survey & Planning",
      description:
        "Our experts analyze your requirements and conduct detailed site surveys to ensure proper system design and installation.",
      icon: <EngineeringIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "Professional Installation",
      description:
        "We provide reliable installation services for Fire Alarm Systems, CCTV, PA Systems, Networking, and IT Infrastructure.",
      icon: <BuildIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "Configuration & Testing",
      description:
        "Every system is carefully configured and tested to ensure maximum performance and reliability.",
      icon: <SettingsSuggestIcon color="primary" sx={{ fontSize: 40 }} />,
    },
    {
      title: "Quality Assurance",
      description:
        "We follow industry standards and best practices to deliver secure and high-quality installations.",
      icon: <VerifiedIcon color="primary" sx={{ fontSize: 40 }} />,
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#f5f7fa", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight="bold" color="primary">
            Installation Services
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            mt={2}
            sx={{ maxWidth: 800, mx: "auto" }}
          >
            We provide professional installation services designed to ensure
            efficiency, reliability, and long-term performance for your systems
            and infrastructure.
          </Typography>
        </Box>

        {/* About */}
        <Paper elevation={3} sx={{ p: 5, borderRadius: 3, mb: 6 }}>
          <Typography variant="h4" fontWeight={600} mb={3}>
            Why Choose Our Installation Services?
          </Typography>

          <Typography color="text.secondary" lineHeight={2}>
            Our experienced team delivers end-to-end installation solutions
            tailored to your specific requirements. From planning and system
            design to installation, testing, and commissioning, we ensure that
            every project is completed with precision and quality.
          </Typography>
        </Paper>

        {/* Service Cards */}
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card
                elevation={3}
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >
                <CardContent>
                  {service.icon}

                  <Typography variant="h5" mt={2} mb={2} fontWeight={600}>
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

        {/* Commitment */}
        <Paper
          elevation={4}
          sx={{
            mt: 8,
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
            We are committed to providing reliable and efficient installation
            services with a focus on quality, safety, and customer satisfaction.
            Our goal is to deliver solutions that exceed your expectations and
            support your long-term success.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default Installation;
