import React from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Divider,
} from "@mui/material";

function Support() {
  return (
    <Box sx={{ backgroundColor: "#f5f7fa", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight="bold" color="primary">
            Support Center
          </Typography>

          <Typography variant="h6" color="text.secondary" mt={2}>
            We're here to help. Your satisfaction is our priority.
          </Typography>
        </Box>

        {/* Introduction */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3, mb: 4 }}>
          <Typography variant="h4" fontWeight={600} mb={3}>
            We're Here to Help
          </Typography>

          <Typography color="text.secondary" lineHeight={2}>
            At our company, customer satisfaction is our highest priority. We
            understand that timely assistance and reliable support are essential
            to ensuring a smooth experience with our products and services. Our
            dedicated support team is always ready to provide guidance, answer
            your questions, and resolve any issues you may encounter.
          </Typography>
        </Paper>

        {/* Services */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3, mb: 4 }}>
          <Typography variant="h4" fontWeight={600} mb={4}>
            How Can We Assist You?
          </Typography>

          <Grid container spacing={3}>
            {[
              "Technical Support and Troubleshooting",
              "Product Information and Recommendations",
              "Installation and Configuration Assistance",
              "Order and Delivery Inquiries",
              "Warranty and Service Requests",
              "After-Sales Support",
            ].map((item, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card elevation={1}>
                  <CardContent>
                    <Typography>✔ {item}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* Contact Information */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3, mb: 4 }}>
          <Typography variant="h4" fontWeight={600} mb={3}>
            Contact Our Support Team
          </Typography>

          <Typography variant="h6" gutterBottom>
            Email Support
          </Typography>

          <Typography color="text.secondary" mb={3}>
            pradeep@ehunt24.com
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="h6" gutterBottom>
            Phone Support
          </Typography>

          <Typography color="text.secondary" mb={3}>
            +91 9112186000, +919643186000
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="h6" gutterBottom>
            Working Hours
          </Typography>

          <Typography color="text.secondary">
            Monday – Saturday: 10:00 AM – 07:00 PM
            <br />
            Sunday: Closed
          </Typography>
        </Paper>

        {/* FAQs */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3, mb: 4 }}>
          <Typography variant="h4" fontWeight={600} mb={4}>
            Frequently Asked Questions
          </Typography>

          <Box mb={3}>
            <Typography variant="h6">
              How can I contact customer support?
            </Typography>

            <Typography color="text.secondary">
              You can reach our support team via email or phone during business
              hours.
            </Typography>
          </Box>

          <Box mb={3}>
            <Typography variant="h6">
              What types of support do you provide?
            </Typography>

            <Typography color="text.secondary">
              We provide assistance related to products, technical issues,
              service requests, and order-related inquiries.
            </Typography>
          </Box>

          <Box mb={3}>
            <Typography variant="h6">
              Do you offer after-sales support?
            </Typography>

            <Typography color="text.secondary">
              Yes, we are committed to delivering reliable after-sales service
              and long-term customer support.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h6">
              How quickly can I expect a response?
            </Typography>

            <Typography color="text.secondary">
              Our team strives to respond to all inquiries promptly and provide
              effective solutions.
            </Typography>
          </Box>
        </Paper>

        {/* Commitment */}
        {/* <Paper
          elevation={4}
          sx={{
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
            We are dedicated to building lasting relationships with our
            customers through professionalism, reliability, and exceptional
            service. Your satisfaction is important to us, and we continually
            strive to exceed your expectations with every interaction.
          </Typography>
        </Paper> */}
      </Container>
    </Box>
  );
}

export default Support;
