import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function CameraProduct({ data }) {
  return (
    <Box>
      {/* Hero */}

      <Box sx={{ bgcolor: "#1565C0", color: "#fff", py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" fontWeight="bold">
                {data.title}
              </Typography>

              <Typography mt={2}>{data.subtitle}</Typography>

              <Typography mt={4}>{data.description}</Typography>

              <Button sx={{ mt: 4 }} variant="contained" color="secondary">
                Get Quote
              </Button>
            </Grid>

            <Grid item xs={12} md={6}>
              <img
                src={data.image}
                alt={data.title}
                style={{
                  width: "100%",
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features */}

      <Container sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Key Features
        </Typography>

        <List>
          {data.features.map((feature) => (
            <ListItem key={feature}>
              <ListItemIcon>
                <CheckCircleIcon color="primary" />
              </ListItemIcon>

              <ListItemText primary={feature} />
            </ListItem>
          ))}
        </List>
      </Container>

      {/* Applications */}

      <Box sx={{ bgcolor: "#f5f5f5", py: 8 }}>
        <Container>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Applications
          </Typography>

          <Grid container spacing={3}>
            {data.applications.map((item) => (
              <Grid item xs={6} md={4} key={item}>
                <Card>
                  <CardContent>
                    <Typography align="center">{item}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
