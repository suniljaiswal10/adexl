import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import SecurityIcon from "@mui/icons-material/Security";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import StorageIcon from "@mui/icons-material/Storage";
import ApartmentIcon from "@mui/icons-material/Apartment";
import DevicesIcon from "@mui/icons-material/Devices";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

const features = [
  {
    title: "Cyber Secure",
    description:
      "STQC certified video management system with advanced cyber security.",
    icon: <VerifiedUserIcon color="primary" fontSize="large" />,
  },
  {
    title: "Centralized Monitoring",
    description:
      "Monitor multiple sites and thousands of cameras from one platform.",
    icon: <ApartmentIcon color="primary" fontSize="large" />,
  },
  {
    title: "Real-time Alerts",
    description:
      "Instant WhatsApp, SMS and Email notifications for critical events.",
    icon: <NotificationsActiveIcon color="primary" fontSize="large" />,
  },
  {
    title: "Smart Storage",
    description:
      "Adaptive recording and H.265+ compression optimize storage usage.",
    icon: <StorageIcon color="primary" fontSize="large" />,
  },
  {
    title: "Enterprise Scalability",
    description: "Supports up to 65,535 cameras and 1,000 concurrent users.",
    icon: <DevicesIcon color="primary" fontSize="large" />,
  },
  {
    title: "Video Analytics",
    description:
      "AI-powered ANPR, vehicle tracking, people counting and intrusion detection.",
    icon: <SecurityIcon color="primary" fontSize="large" />,
  },
];

const applications = [
  "Centralized Video Surveillance",
  "Parking Management",
  "Perimeter Security",
  "Access Control Integration",
  "Weighbridge Integration",
  "Industrial Security",
  "Smart City Monitoring",
  "Campus Surveillance",
];

const resources = [
  "Product Brochure",
  "Datasheet",
  "Installation Manual",
  "Technical Specifications",
  "Presentation",
  "Product Video",
];

export default function VideoManagementSystem() {
  return (
    <Box>
      {/* Hero */}

      <Box
        sx={{
          background: "linear-gradient(90deg,#0d47a1,#1976d2)",
          color: "#fff",
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip
                label="Video Management Software"
                color="secondary"
                sx={{ mb: 2 }}
              />

              <Typography variant="h3" fontWeight="bold">
                SATATYA SAMAS
              </Typography>

              <Typography variant="h5" sx={{ mt: 2 }}>
                Enterprise Video Management System
              </Typography>

              <Typography
                sx={{
                  mt: 3,
                  mb: 4,
                  color: "rgba(255,255,255,.9)",
                }}
              >
                Powerful enterprise-grade Video Management Software designed for
                centralized monitoring, intelligent analytics, cyber security
                and seamless surveillance across multiple locations.
              </Typography>

              <Button variant="contained" color="secondary" size="large">
                Request a Quote
              </Button>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/images/vms.png"
                sx={{
                  width: "100%",
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Overview */}

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Overview
        </Typography>

        <Typography color="text.secondary" lineHeight={2}>
          SATATYA SAMAS is an enterprise-grade Video Management System developed
          for organizations managing multiple facilities or large campuses. It
          simplifies surveillance by providing centralized monitoring,
          intelligent video analytics, role-based access control, quick evidence
          retrieval, and secure data storage through a cyber-secure
          architecture.
        </Typography>
      </Container>

      {/* Features */}

      <Box sx={{ bgcolor: "#f5f5f5", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" textAlign="center" fontWeight="bold" mb={6}>
            Key Features
          </Typography>

          <Grid container spacing={4}>
            {features.map((feature) => (
              <Grid item xs={12} md={4} key={feature.title}>
                <Card elevation={3}>
                  <CardContent>
                    {feature.icon}

                    <Typography variant="h6" mt={2} mb={1}>
                      {feature.title}
                    </Typography>

                    <Typography color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Applications */}

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Applications
        </Typography>

        <Grid container spacing={3}>
          {applications.map((app) => (
            <Grid item xs={12} sm={6} md={3} key={app}>
              <Card>
                <CardContent>
                  <Typography align="center">{app}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Architecture */}

      <Box sx={{ bgcolor: "#fafafa", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Deployment Architecture
          </Typography>

          <Typography mb={4}>
            Centralized and distributed deployment with recording servers,
            management servers, operator workstations, mobile clients, IP
            cameras and NVR integration.
          </Typography>

          <Box
            component="img"
            src="/images/vms-architecture.png"
            sx={{
              width: "100%",
              borderRadius: 2,
            }}
          />
        </Container>
      </Box>

      {/* Specifications */}

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Technical Specifications
        </Typography>

        <Stack spacing={2}>
          <Typography>✔ Supports up to 65,535 Cameras</Typography>

          <Typography>✔ 400 Cameras per Recording Server</Typography>

          <Typography>✔ 1000 Concurrent Users</Typography>

          <Typography>✔ Distributed & Centralized Deployment</Typography>

          <Typography>✔ ONVIF Compatible</Typography>

          <Typography>✔ H.265 Video Compression</Typography>

          <Typography>✔ WhatsApp, Email & SMS Alerts</Typography>

          <Typography>✔ STQC Certified Cyber Security</Typography>
        </Stack>
      </Container>

      {/* Resources */}

      <Box sx={{ bgcolor: "#f5f5f5", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Resources
          </Typography>

          <Grid container spacing={3}>
            {resources.map((resource) => (
              <Grid item xs={12} sm={6} md={4} key={resource}>
                <Card>
                  <CardContent>
                    <Typography align="center">{resource}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}

      <Box
        sx={{
          py: 8,
          bgcolor: "#0d47a1",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight="bold">
            Ready to Upgrade Your Video Surveillance?
          </Typography>

          <Typography sx={{ mt: 2, mb: 4 }}>
            Deploy an enterprise-grade Video Management System with centralized
            monitoring, AI analytics, cyber security and real-time event
            management.
          </Typography>

          <Button variant="contained" color="secondary" size="large">
            Request a Quote
          </Button>
        </Container>
      </Box>
    </Box>
  );
}
