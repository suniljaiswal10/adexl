import React, { useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Button,
  Stack,
  Tab,
  Tabs,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
} from "@mui/material";
import { Link } from "react-router-dom";
import { MdCheckCircle, MdArrowForward } from "react-icons/md";
import {
  FaShieldAlt,
  FaPhone,
  FaVolumeUp,
  FaBell,
  FaNetworkWired,
  FaVideo,
} from "react-icons/fa";

// Solutions Data
const solutionsData = [
  {
    id: 1,
    code: "fire-alarm",
    title: "Fire Alarm System",
    icon: <FaShieldAlt size={40} />,
    shortDesc: "Advanced fire detection and alarm systems",
    description:
      "Comprehensive fire alarm solutions with wireless connectivity, smart alerts, and 24/7 monitoring capabilities for residential and commercial buildings.",
    image: "https://via.placeholder.com/400x300?text=Fire+Alarm+System",
    features: [
      "Advanced smoke and heat detection",
      "Wireless connectivity for easy installation",
      "Smart mobile notifications",
      "24/7 Professional monitoring service",
      "Auto-dialing to emergency contacts",
      "Battery backup system",
      "Multi-zone management",
      "Voice announcement capability",
    ],
    benefits: [
      "Early detection saves lives",
      "Reduced insurance premiums",
      "Compliance with fire safety codes",
      "Peace of mind for property owners",
      "Quick emergency response",
      "Maintenance alerts",
    ],
    applications: [
      "Commercial Buildings",
      "Hospitals & Healthcare",
      "Educational Institutions",
      "Hotels & Hospitality",
      "Industrial Facilities",
      "Residential Complexes",
      "Data Centers",
      "Government Buildings",
    ],
    specs: {
      detectionTypes: ["Smoke", "Heat", "Flame"],
      coverage: "Up to 50,000 sq ft",
      response: "< 2 seconds",
      battery: "24-48 hours backup",
    },
  },
  {
    id: 2,
    code: "nursing-call",
    title: "Nursing Call Bell System",
    icon: <FaPhone size={40} />,
    shortDesc: "Hospital-grade communication system",
    description:
      "Wireless nursing call bell system designed for hospitals and healthcare facilities to improve patient care response time and staff efficiency.",
    image: "https://via.placeholder.com/400x300?text=Nursing+Call+Bell",
    features: [
      "Wireless call bell units for patients",
      "Staff pagers with priority alerts",
      "Real-time call status monitoring",
      "Bed tracking and location services",
      "Call history and analytics",
      "Priority alert levels",
      "Long battery life (7-10 days)",
      "Weather-resistant design",
    ],
    benefits: [
      "Faster patient response time",
      "Improved patient satisfaction",
      "Better staff efficiency",
      "Reduced patient falls",
      "Enhanced healthcare quality",
      "Real-time visibility",
      "Easy installation",
      "Cost-effective",
    ],
    applications: [
      "Hospitals",
      "Nursing Homes",
      "Clinics",
      "Medical Centers",
      "Rehabilitation Centers",
      "Hospice Care",
      "Assisted Living Facilities",
      "Private Practices",
    ],
    specs: {
      range: "Up to 500 meters",
      coverage: "Unlimited zones",
      battery: "7-10 days",
      response: "< 1 second",
    },
  },
  {
    id: 3,
    code: "pa-system",
    title: "PA System",
    icon: <FaVolumeUp size={40} />,
    shortDesc: "Public announcement system",
    description:
      "Professional PA systems for announcements, emergency alerts, and background music with zone-based control and high-quality audio output.",
    image: "https://via.placeholder.com/400x300?text=PA+System",
    features: [
      "Multi-zone coverage capability",
      "Emergency override function",
      "Adjustable volume control",
      "Multiple microphone inputs",
      "Built-in amplifier (up to 300W)",
      "Background music support",
      "Priority alert system",
      "Remote control capability",
    ],
    benefits: [
      "Clear communication to all areas",
      "Emergency alert capability",
      "Professional audio quality",
      "Easy operation",
      "Flexible zone management",
      "Low power consumption",
      "Reliable performance",
      "Customizable features",
    ],
    applications: [
      "Shopping Malls",
      "Airports & Terminals",
      "Railways & Bus Stations",
      "Schools & Colleges",
      "Hospitals",
      "Corporate Offices",
      "Industrial Plants",
      "Public Events",
    ],
    specs: {
      powerOutput: "50W - 300W",
      zones: "Up to 16 zones",
      frequency: "20Hz - 20kHz",
      impedance: "4-8 Ohm",
    },
  },
  {
    id: 4,
    code: "school-bell",
    title: "School Bell System",
    icon: <FaBell size={40} />,
    shortDesc: "Automated school timing system",
    description:
      "Programmable digital school bell system with customizable tones, automatic scheduling, and WiFi control for efficient campus management.",
    image: "https://via.placeholder.com/400x300?text=School+Bell",
    features: [
      "Programmable bell schedules",
      "Multiple pre-loaded tones",
      "WiFi/Network control",
      "Mobile app integration",
      "Auto-sync time with server",
      "Holiday & vacation settings",
      "Zone-based bell ringing",
      "Backup battery system",
    ],
    benefits: [
      "Eliminates manual bell ringing",
      "Ensures punctuality",
      "Improves discipline",
      "Flexibility in scheduling",
      "Professional appearance",
      "Easy maintenance",
      "Centralized control",
      "Better time management",
    ],
    applications: [
      "Schools",
      "Colleges & Universities",
      "Training Centers",
      "Coaching Institutes",
      "Daycare Centers",
      "Corporate Offices",
      "Industrial Plants",
      "Government Institutions",
    ],
    specs: {
      zones: "Unlimited",
      speakers: "Waterproof design",
      control: "WiFi enabled",
      scheduling: "Flexible customization",
    },
  },
  {
    id: 5,
    code: "cctv",
    title: "CCTV System",
    icon: <FaVideo size={40} />,
    shortDesc: "Comprehensive video surveillance",
    description:
      "Advanced CCTV systems with 4K resolution, night vision, cloud storage, and intelligent analytics for complete security coverage.",
    image: "https://via.placeholder.com/400x300?text=CCTV+System",
    features: [
      "4K Ultra HD resolution",
      "Advanced night vision (IR)",
      "Motion detection & alerts",
      "Cloud & local storage",
      "Mobile viewing capability",
      "Intelligent analytics",
      "Weatherproof design",
      "Wide-angle coverage",
    ],
    benefits: [
      "High-quality video evidence",
      "Real-time monitoring",
      "Crime prevention",
      "Evidence collection",
      "Remote access anywhere",
      "Intelligent alerts",
      "Low bandwidth requirement",
      "Easy integration",
    ],
    applications: [
      "Banks & Financial Institutions",
      "Retail Stores",
      "Offices & Corporate Buildings",
      "Hospitals",
      "Schools",
      "Hotels",
      "Factories & Warehouses",
      "Parking Areas",
    ],
    specs: {
      resolution: "1080P - 4K",
      nightVision: "Up to 30 meters",
      storage: "Cloud + Local",
      frameRate: "30 FPS",
    },
  },
  {
    id: 6,
    code: "it-infra",
    title: "IT Infrastructure",
    icon: <FaNetworkWired size={40} />,
    shortDesc: "Enterprise networking solutions",
    description:
      "Complete IT infrastructure setup including network switches, cabling, servers, and management systems for enterprise-level connectivity.",
    image: "https://via.placeholder.com/400x300?text=IT+Infrastructure",
    features: [
      "Managed network switches",
      "Gigabit Ethernet connectivity",
      "Structured cabling system",
      "Server rack solutions",
      "Network security appliances",
      "Backup systems",
      "Management console software",
      "24/7 monitoring",
    ],
    benefits: [
      "Reliable connectivity",
      "High-speed data transfer",
      "Scalable architecture",
      "Enhanced security",
      "Easy management",
      "Reduced downtime",
      "Professional support",
      "Cost-effective",
    ],
    applications: [
      "Corporate Offices",
      "Data Centers",
      "Universities",
      "Hospitals",
      "Government Agencies",
      "Manufacturing Units",
      "Retail Networks",
      "ISPs",
    ],
    specs: {
      ports: "24-48 ports",
      bandwidth: "Gigabit speeds",
      management: "SNMP compatible",
      redundancy: "Dual power supply",
    },
  },
];

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

function Solutions() {
  const [selectedSolution, setSelectedSolution] = useState(solutionsData[0]);
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          py: 6,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: "2rem", md: "2.5rem" },
            }}
          >
            Our Solutions
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 300,
              fontSize: { xs: "1rem", md: "1.1rem" },
              opacity: 0.9,
            }}
          >
            Comprehensive security and communication solutions designed for your
            needs
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Solutions Grid */}
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, mb: 4, textAlign: "center" }}
        >
          Choose Your Solution
        </Typography>

        <Grid container spacing={3} sx={{ mb: 6 }}>
          {solutionsData.map((solution) => (
            <Grid item xs={12} sm={6} md={4} key={solution.id}>
              <Card
                onClick={() => {
                  setSelectedSolution(solution);
                  setTabValue(0);
                }}
                sx={{
                  cursor: "pointer",
                  height: "100%",
                  transition: "all 0.3s ease",
                  border:
                    selectedSolution.id === solution.id
                      ? "2px solid #1976d2"
                      : "1px solid #e0e0e0",
                  bgcolor:
                    selectedSolution.id === solution.id ? "#f3f7ff" : "white",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
                    borderColor: "#1976d2",
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ textAlign: "center", mb: 2, color: "#1976d2" }}>
                    {solution.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                      textAlign: "center",
                    }}
                  >
                    {solution.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{
                      textAlign: "center",
                      minHeight: "40px",
                    }}
                  >
                    {solution.shortDesc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Detailed Solution View */}
        <Paper elevation={0} sx={{ bgcolor: "white", borderRadius: 2, p: 4 }}>
          {/* Solution Header */}
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src={selectedSolution.image}
                alt={selectedSolution.title}
                sx={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "400px",
                  objectFit: "cover",
                  borderRadius: 2,
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Stack spacing={2}>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    color: "#333",
                    fontSize: { xs: "1.8rem", md: "2.2rem" },
                  }}
                >
                  {selectedSolution.title}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#666",
                    fontSize: "1rem",
                    lineHeight: 1.7,
                  }}
                >
                  {selectedSolution.description}
                </Typography>

                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<MdArrowForward />}
                    component={Link}
                    to={`/products/${selectedSolution.code}`}
                    sx={{
                      bgcolor: "#1976d2",
                      py: 1.5,
                    }}
                  >
                    View Products
                  </Button>

                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: "#1976d2",
                      color: "#1976d2",
                      py: 1.5,
                    }}
                  >
                    Request Demo
                  </Button>
                </Stack>

                {/* Specs */}
                <Paper
                  elevation={0}
                  sx={{
                    bgcolor: "#f9f9f9",
                    p: 2,
                    borderRadius: 1,
                    border: "1px solid #e0e0e0",
                  }}
                >
                  <Grid container spacing={2}>
                    {Object.entries(selectedSolution.specs).map(
                      ([key, value]) => (
                        <Grid item xs={6} key={key}>
                          <Typography
                            variant="caption"
                            sx={{
                              color: "#999",
                              textTransform: "capitalize",
                              display: "block",
                            }}
                          >
                            {key.replace(/([A-Z])/g, " $1")}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              color: "#333",
                            }}
                          >
                            {value}
                          </Typography>
                        </Grid>
                      ),
                    )}
                  </Grid>
                </Paper>
              </Stack>
            </Grid>
          </Grid>

          {/* Tabs for detailed information */}
          <Box sx={{ mt: 6, borderTop: "1px solid #e0e0e0", pt: 3 }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="solution details"
              sx={{
                borderBottom: "2px solid #e0e0e0",
              }}
            >
              <Tab label="Features" id="tab-0" aria-controls="tabpanel-0" />
              <Tab label="Benefits" id="tab-1" aria-controls="tabpanel-1" />
              <Tab label="Applications" id="tab-2" aria-controls="tabpanel-2" />
            </Tabs>

            {/* Features Tab */}
            <TabPanel value={tabValue} index={0}>
              <List>
                {selectedSolution.features.map((feature, idx) => (
                  <ListItem key={idx} sx={{ py: 1.5 }}>
                    <ListItemIcon sx={{ color: "#1976d2", minWidth: 40 }}>
                      <MdCheckCircle />
                    </ListItemIcon>
                    <ListItemText
                      primary={feature}
                      primaryTypographyProps={{
                        fontWeight: 500,
                        color: "#333",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </TabPanel>

            {/* Benefits Tab */}
            <TabPanel value={tabValue} index={1}>
              <Grid container spacing={2}>
                {selectedSolution.benefits.map((benefit, idx) => (
                  <Grid item xs={12} sm={6} key={idx}>
                    <Box
                      sx={{
                        p: 2,
                        bgcolor: "#f9f9f9",
                        borderRadius: 1,
                        border: "1px solid #e0e0e0",
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <MdCheckCircle
                        size={24}
                        color="#1976d2"
                        style={{ flexShrink: 0 }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {benefit}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </TabPanel>

            {/* Applications Tab */}
            <TabPanel value={tabValue} index={2}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {selectedSolution.applications.map((app, idx) => (
                  <Chip
                    key={idx}
                    label={app}
                    sx={{
                      bgcolor: "#e3f2fd",
                      color: "#1976d2",
                      fontWeight: 500,
                      height: 32,
                      fontSize: "0.9rem",
                    }}
                  />
                ))}
              </Box>
            </TabPanel>
          </Box>
        </Paper>

        {/* CTA Section */}
        <Paper
          elevation={0}
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            p: 6,
            borderRadius: 2,
            textAlign: "center",
            mt: 6,
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
            Ready to Get Started?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
            Contact our expert team to find the perfect solution for your needs
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: "white",
                color: "#667eea",
                fontWeight: 700,
                px: 4,
                "&:hover": {
                  bgcolor: "#f0f0f0",
                },
              }}
            >
              Contact Sales
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: "white",
                color: "white",
                fontWeight: 700,
                px: 4,
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              Schedule Demo
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

export default Solutions;
