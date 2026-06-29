import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
} from "@mui/material";

import { Facebook, Instagram, LinkedIn, Twitter } from "@mui/icons-material";

function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "#111827",
        color: "white",
        mt: 8,
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          {/* Company */}
          {/* <Grid item xs={12} md={4}>
            <Typography variant="h5" fontWeight="bold" mb={2}>
              ADEXL
            </Typography>

            <Typography color="gray">
              We provide innovative products and reliable solutions designed to
              help businesses and customers achieve their goals with confidence.
            </Typography>
          </Grid> */}

          {/* Quick Links */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Quick Links
            </Typography>

            <Box display="flex" flexDirection="column" gap={1}>
              <Link href="/" color="inherit" underline="hover">
                Home
              </Link>

              <Link href="/about-us" color="inherit" underline="hover">
                About Us
              </Link>

              <Link href="/support" color="inherit" underline="hover">
                Support
              </Link>

              <Link href="/contact-us" color="inherit" underline="hover">
                Contact Us
              </Link>
            </Box>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Contact Information
            </Typography>

            <Typography color="gray">📍 A-96 Sector-63 Noida, India</Typography>

            <Typography color="gray">📧 pradeep@ehunt24.com</Typography>

            <Typography color="gray">
              📞 +91 9212186000, +919643186000
            </Typography>

            <Box mt={2}>
              <IconButton sx={{ color: "white" }}>
                <Facebook />
              </IconButton>

              <IconButton sx={{ color: "white" }}>
                <Instagram />
              </IconButton>

              <IconButton sx={{ color: "white" }}>
                <LinkedIn />
              </IconButton>

              <IconButton sx={{ color: "white" }}>
                <Twitter />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            mt: 5,
            pt: 3,
            textAlign: "center",
          }}
        >
          <Typography color="gray">
            © {new Date().getFullYear()} ADEXL. All Rights Reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
