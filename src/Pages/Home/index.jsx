// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Container,
//   Typography,
//   Button,
//   Stack,
//   Card,
//   Grid,
// } from "@mui/material";
// import { Link } from "react-router-dom";
// import { MdArrowForward } from "react-icons/md";

// const HeroSection = () => {
//   const [activeSlide, setActiveSlide] = useState(0);

//   const slides = [
//     {
//       id: 1,
//       title: "Premium Security Solutions",
//       subtitle: "Advanced CCTV & Alarm Systems",
//       description:
//         "Protect your business with our state-of-the-art security systems",
//       bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//       image: "https://via.placeholder.com/600x400?text=Security+Solutions",
//       ctaText: "Explore Security",
//       ctaLink: "/solutions/fire-alarm",
//     },
//     {
//       id: 2,
//       title: "Smart Communication Systems",
//       subtitle: "PA & Call Bell Solutions",
//       description:
//         "Enhance communication across your facilities with modern systems",
//       bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
//       image: "https://via.placeholder.com/600x400?text=Communication+Systems",
//       ctaText: "Learn More",
//       ctaLink: "/solutions/nursing-call",
//     },
//     {
//       id: 3,
//       title: "IT Infrastructure",
//       subtitle: "Enterprise Networking Solutions",
//       description: "Build robust network infrastructure for your organization",
//       bgGradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
//       image: "https://via.placeholder.com/600x400?text=IT+Infrastructure",
//       ctaText: "View Products",
//       ctaLink: "/products",
//     },
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveSlide((prev) => (prev + 1) % slides.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <Box
//       sx={{
//         background: slides[activeSlide].bgGradient,
//         minHeight: "500px",
//         display: "flex",
//         alignItems: "center",
//         position: "relative",
//         overflow: "hidden",
//         transition: "all 0.8s ease-in-out",
//         "&::before": {
//           content: '""',
//           position: "absolute",
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           background:
//             "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
//           pointerEvents: "none",
//         },
//       }}
//     >
//       <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
//         <Grid container spacing={4} alignItems="center">
//           {/* Left Content */}
//           <Grid item xs={12} md={6}>
//             <Stack spacing={3}>
//               <Box>
//                 <Typography
//                   variant="overline"
//                   sx={{
//                     color: "rgba(255, 255, 255, 0.8)",
//                     fontSize: "0.9rem",
//                     fontWeight: 600,
//                     letterSpacing: "2px",
//                   }}
//                 >
//                   {slides[activeSlide].subtitle}
//                 </Typography>

//                 <Typography
//                   variant="h2"
//                   component="h1"
//                   sx={{
//                     color: "white",
//                     fontWeight: 800,
//                     fontSize: { xs: "2rem", sm: "2.5rem", md: "3.5rem" },
//                     lineHeight: 1.2,
//                     mt: 2,
//                     mb: 2,
//                   }}
//                 >
//                   {slides[activeSlide].title}
//                 </Typography>

//                 <Typography
//                   variant="h6"
//                   sx={{
//                     color: "rgba(255, 255, 255, 0.9)",
//                     fontWeight: 300,
//                     fontSize: { xs: "1rem", md: "1.2rem" },
//                     maxWidth: "500px",
//                   }}
//                 >
//                   {slides[activeSlide].description}
//                 </Typography>
//               </Box>

//               {/* CTA Buttons */}
//               <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
//                 <Button
//                   component={Link}
//                   to={slides[activeSlide].ctaLink}
//                   variant="contained"
//                   size="large"
//                   endIcon={<MdArrowForward />}
//                   sx={{
//                     bgcolor: "white",
//                     color: "#667eea",
//                     fontWeight: 700,
//                     px: 4,
//                     py: 1.5,
//                     borderRadius: 1,
//                     textTransform: "none",
//                     fontSize: "1rem",
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       bgcolor: "#f0f0f0",
//                       transform: "translateX(4px)",
//                       boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
//                     },
//                   }}
//                 >
//                   {slides[activeSlide].ctaText}
//                 </Button>

//                 <Button
//                   variant="outlined"
//                   size="large"
//                   sx={{
//                     borderColor: "white",
//                     color: "white",
//                     fontWeight: 700,
//                     px: 4,
//                     py: 1.5,
//                     textTransform: "none",
//                     fontSize: "1rem",
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       bgcolor: "rgba(255, 255, 255, 0.1)",
//                       borderColor: "white",
//                     },
//                   }}
//                 >
//                   Contact Sales
//                 </Button>
//               </Stack>
//             </Stack>
//           </Grid>

//           {/* Right Image */}
//           <Grid item xs={12} md={6}>
//             <Box
//               component="img"
//               src={slides[activeSlide].image}
//               alt={slides[activeSlide].title}
//               sx={{
//                 width: "100%",
//                 height: "auto",
//                 maxHeight: "400px",
//                 objectFit: "cover",
//                 borderRadius: 2,
//                 boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
//                 animation: "slideIn 0.8s ease-in-out",
//                 "@keyframes slideIn": {
//                   from: {
//                     opacity: 0,
//                     transform: "translateX(40px)",
//                   },
//                   to: {
//                     opacity: 1,
//                     transform: "translateX(0)",
//                   },
//                 },
//               }}
//             />
//           </Grid>
//         </Grid>
//       </Container>

//       {/* Slide Indicators */}
//       <Box
//         sx={{
//           position: "absolute",
//           bottom: 30,
//           left: "50%",
//           transform: "translateX(-50%)",
//           display: "flex",
//           gap: 1,
//           zIndex: 2,
//         }}
//       >
//         {slides.map((_, index) => (
//           <Box
//             key={index}
//             onClick={() => setActiveSlide(index)}
//             sx={{
//               width: activeSlide === index ? 32 : 10,
//               height: 10,
//               borderRadius: 2,
//               bgcolor:
//                 activeSlide === index ? "white" : "rgba(255, 255, 255, 0.5)",
//               cursor: "pointer",
//               transition: "all 0.3s ease",
//               "&:hover": {
//                 bgcolor: "white",
//               },
//             }}
//           />
//         ))}
//       </Box>

//       {/* Features Section Below Hero */}
//       <Box
//         sx={{
//           position: "absolute",
//           bottom: -80,
//           left: 0,
//           right: 0,
//           zIndex: 2,
//         }}
//       >
//         <Container maxWidth="lg">
//           <Grid container spacing={2}>
//             {[
//               {
//                 icon: "🚀",
//                 title: "Fast Delivery",
//                 description: "Quick installation & setup",
//               },
//               {
//                 icon: "🛡️",
//                 title: "Quality Assured",
//                 description: "Premium grade products",
//               },
//               {
//                 icon: "💰",
//                 title: "Best Price",
//                 description: "Competitive pricing guaranteed",
//               },
//               {
//                 icon: "🤝",
//                 title: "Expert Support",
//                 description: "24/7 customer support",
//               },
//             ].map((feature, idx) => (
//               <Grid item xs={12} sm={6} md={3} key={idx}>
//                 <Card
//                   sx={{
//                     textAlign: "center",
//                     p: 2,
//                     bgcolor: "white",
//                     borderRadius: 2,
//                     border: "1px solid #e0e0e0",
//                     boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       transform: "translateY(-4px)",
//                       boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
//                     },
//                   }}
//                 >
//                   <Typography
//                     sx={{
//                       fontSize: "2.5rem",
//                       mb: 1,
//                     }}
//                   >
//                     {feature.icon}
//                   </Typography>
//                   <Typography
//                     variant="subtitle1"
//                     sx={{
//                       fontWeight: 600,
//                       color: "#333",
//                       mb: 0.5,
//                     }}
//                   >
//                     {feature.title}
//                   </Typography>
//                   <Typography variant="caption" color="textSecondary">
//                     {feature.description}
//                   </Typography>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>
//         </Container>
//       </Box>
//     </Box>
//   );
// };

// export default HeroSection;

import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Card,
  Grid,
} from "@mui/material";
import { Link } from "react-router-dom";
import { MdArrowForward } from "react-icons/md";

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Premium Security Solutions",
      subtitle: "Advanced CCTV & Alarm Systems",
      description:
        "Protect your business with our state-of-the-art security systems",
      bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      bgColor: "#667eea",
      ctaText: "Explore Security",
      ctaLink: "/solutions/fire-alarm",
    },
    {
      id: 2,
      title: "Smart Communication Systems",
      subtitle: "PA & Call Bell Solutions",
      description:
        "Enhance communication across your facilities with modern systems",
      bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      bgColor: "#f5576c",
      ctaText: "Learn More",
      ctaLink: "/solutions/nursing-call",
    },
    {
      id: 3,
      title: "IT Infrastructure",
      subtitle: "Enterprise Networking Solutions",
      description: "Build robust network infrastructure for your organization",
      bgGradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      bgColor: "#4facfe",
      ctaText: "View Products",
      ctaLink: "/products",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Box
        sx={{
          background: slides[activeSlide].bgGradient,
          minHeight: "480px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          transition: "all 0.8s ease-in-out",
          py: 6,
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Grid container spacing={4} alignItems="center">
            {/* Left Content */}
            <Grid item xs={12} md={6}>
              <Stack spacing={3}>
                <Box>
                  <Typography
                    variant="overline"
                    sx={{
                      color: "rgba(255, 255, 255, 0.8)",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      letterSpacing: "2px",
                    }}
                  >
                    {slides[activeSlide].subtitle}
                  </Typography>

                  <Typography
                    variant="h2"
                    component="h1"
                    sx={{
                      color: "white",
                      fontWeight: 800,
                      fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.8rem" },
                      lineHeight: 1.2,
                      mt: 2,
                      mb: 2,
                    }}
                  >
                    {slides[activeSlide].title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: "rgba(255, 255, 255, 0.9)",
                      fontWeight: 300,
                      fontSize: { xs: "0.95rem", md: "1.1rem" },
                      maxWidth: "500px",
                      lineHeight: 1.6,
                    }}
                  >
                    {slides[activeSlide].description}
                  </Typography>
                </Box>

                {/* CTA Buttons */}
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <Button
                    component={Link}
                    to={slides[activeSlide].ctaLink}
                    variant="contained"
                    size="large"
                    endIcon={<MdArrowForward />}
                    sx={{
                      bgcolor: "white",
                      color: slides[activeSlide].bgColor,
                      fontWeight: 700,
                      px: 4,
                      py: 1.5,
                      borderRadius: 1,
                      textTransform: "none",
                      fontSize: "1rem",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        bgcolor: "#f0f0f0",
                        transform: "translateX(4px)",
                        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
                      },
                    }}
                  >
                    {slides[activeSlide].ctaText}
                  </Button>

                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: "white",
                      color: "white",
                      fontWeight: 700,
                      px: 4,
                      py: 1.5,
                      textTransform: "none",
                      fontSize: "1rem",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        bgcolor: "rgba(255, 255, 255, 0.1)",
                        borderColor: "white",
                      },
                    }}
                  >
                    Contact Sales
                  </Button>
                </Stack>
              </Stack>
            </Grid>

            {/* Right Image */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: { xs: "250px", md: "350px" },
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: 2,
                  overflow: "hidden",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                }}
              >
                {/* Icon/Emoji instead of image */}
                <Typography
                  sx={{
                    fontSize: { xs: "80px", md: "120px" },
                    opacity: 0.8,
                    animation: "float 3s ease-in-out infinite",
                    "@keyframes float": {
                      "0%": {
                        transform: "translateY(0px)",
                      },
                      "50%": {
                        transform: "translateY(-20px)",
                      },
                      "100%": {
                        transform: "translateY(0px)",
                      },
                    },
                  }}
                >
                  {activeSlide === 0 && "📹"}
                  {activeSlide === 1 && "📢"}
                  {activeSlide === 2 && "🌐"}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>

        {/* Slide Indicators */}
        <Box
          sx={{
            position: "absolute",
            bottom: 20,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 1.5,
            zIndex: 2,
          }}
        >
          {slides.map((_, index) => (
            <Box
              key={index}
              onClick={() => setActiveSlide(index)}
              sx={{
                width: activeSlide === index ? 32 : 10,
                height: 10,
                borderRadius: 2,
                bgcolor:
                  activeSlide === index ? "white" : "rgba(255, 255, 255, 0.5)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                  bgcolor: "white",
                },
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Features Section */}
      <Box sx={{ bgcolor: "white", py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {[
              {
                icon: "🚀",
                title: "Fast Delivery",
                description: "Quick installation & setup",
              },
              {
                icon: "🛡️",
                title: "Quality Assured",
                description: "Premium grade products",
              },
              {
                icon: "💰",
                title: "Best Price",
                description: "Competitive pricing guaranteed",
              },
              {
                icon: "🤝",
                title: "Expert Support",
                description: "24/7 customer support",
              },
            ].map((feature, idx) => (
              <Grid item xs={12} sm={6} md={3} key={idx}>
                <Card
                  sx={{
                    textAlign: "center",
                    p: 3,
                    bgcolor: "white",
                    borderRadius: 2,
                    border: "1px solid #e0e0e0",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                    transition: "all 0.3s ease",
                    height: "100%",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
                      borderColor: "#1976d2",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "3rem",
                      mb: 1,
                    }}
                  >
                    {feature.icon}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 700,
                      color: "#333",
                      mb: 1,
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{
                      fontSize: "0.95rem",
                    }}
                  >
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default HeroSection;
