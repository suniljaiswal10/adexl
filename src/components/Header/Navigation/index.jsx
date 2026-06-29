import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Button,
  Popover,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

const menuData = [
  {
    title: "Solutions",
    categories: [
      {
        name: "Fire Alarm System",
        sections: [
          {
            title: "Conventional Fire Alarm",
            items: [
              "Smoke Detector",
              "Heat Detector",
              "Manual Call Point",
              "Hooter",
              "Fire Alarm Panel",
              "Response Indicator",
            ],
          },
          {
            title: "Addressable Fire Alarm",
            items: [
              "Addressable Panel",
              "Loop Detector",
              "Addressable MCP",
              "Monitor Module",
              "Control Module",
            ],
          },
        ],
      },
      {
        name: "Nursing Call Bell",
        sections: [
          {
            title: "Patient Calling",
            items: [
              "Bedside Unit",
              "Display Unit",
              "Master Station",
              "Corridor Light",
            ],
          },
        ],
      },
      {
        name: "PA System",
        sections: [
          {
            title: "Audio Devices",
            items: [
              "Amplifier",
              "Mixer",
              "Paging Console",
              "Ceiling Speaker",
              "Horn Speaker",
              "Column Speaker",
            ],
          },
        ],
      },
      {
        name: "School Bell System",
        sections: [
          {
            title: "Bell System",
            items: ["Digital Timer", "Wireless Bell", "Electronic Bell"],
          },
        ],
      },
      {
        name: "IT Infrastructure",
        sections: [
          {
            title: "Networking",
            items: [
              "Server Rack",
              "Structured Cabling",
              "Patch Panel",
              "Network Switch",
              "Router",
            ],
          },
        ],
      },
    ],
  },

  {
    title: "Products",
    categories: [
      {
        name: "Video Surveillance",
        sections: [
          {
            title: "Network Cameras",
            items: [
              "Bullet Camera",
              "Mini Bullet Camera",
              "Dome Camera",
              "Mini Dome Camera",
              "Turret Camera",
              "PTZ Camera",
              "Thermal Camera",
              "ANPR Camera",
            ],
          },
          {
            title: "Recorders",
            items: ["NVR", "DVR", "Hybrid Recorder"],
          },
          {
            title: "Video Management",
            items: ["VMS Software", "CMS Software", "Mobile Client"],
          },
          {
            title: "Accessories",
            items: [
              "PoE Switch",
              "Hard Disk",
              "Camera Bracket",
              "Power Supply",
            ],
          },
        ],
      },

      // {
      //   name: "Access Control",
      //   sections: [
      //     {
      //       title: "Biometric",
      //       items: [
      //         "Fingerprint Reader",
      //         "Face Recognition",
      //         "RFID Reader",
      //         "Attendance Device",
      //       ],
      //     },
      //     {
      //       title: "Door Security",
      //       items: [
      //         "Door Controller",
      //         "Magnetic Lock",
      //         "Exit Switch",
      //         "Power Supply",
      //       ],
      //     },
      //   ],
      // },
      {
        name: "Access Control",
        sections: [
          {
            title: "Door Controllers",
            items: [
              "Door Controller",
              "Two Door Controller",
              "Face-based Door Controller",
              "Vandal Resistant Biometric Door Controller",
              "Aux-supported Biometric Door Controller",
              "Compact Biometric Door Controller",
            ],
          },
          {
            title: "Readers && Deployment",
            items: [
              "Compact Reader Series",
              "Touch Screen Reader Series",
              "Cloud-based",
              "Server-based",
            ],
          },
          {
            title: "Access Control Hub",
            items: ["COSEC PANEL200P", "COSEC ARC IO800"],
          },
          // {
          //   title: "Input Output Controller",
          //   items: ["COSEC ARC IO800"],
          // },
          // {
          //   title: "Deployment",
          //   items: ["Cloud-based", "Server-based"],
          // },
          {
            title: "Accessories",
            items: [
              "Power Supply",
              "Electromagnetic Lock",
              "Electric Strike Lock",
              "Exit Button",
              "Exit Switch",
              "Emergency Break Glass",
              "Door Sensor",
              "Door Closer",
              "RFID Cards",
              "RFID Key Fobs",
              "PVC Access Cards",
            ],
          },
        ],
      },
      {
        name: "Time Attendance",
        sections: [
          {
            title: "Attendance Devices",
            items: [
              "Fingerprint Attendance",
              "Face Attendance",
              "RFID Attendance",
            ],
          },
        ],
      },
      {
        name: "Telecom",
        sections: [
          {
            title: "PBX",
            items: ["Small Modular PBX: VISIONPRO"],
          },

          {
            title: "Hybrid PBX",
            items: [
              "Small Modular Hybrid IP-PBX: ETERNITY NENX",
              "For Small Business: ETERNITY PENX",
              "For Small and Medium Enterprise: ETERNITY GENX",
              "For Large Enterprise: ETERNITY MENX/LENX",
            ],
          },

          {
            title: "Embedded IP-PBX",
            items: ["PRASAR UCS - SPARK200"],
          },

          {
            title: "IP-PBX Server Application",
            items: ["ANANT"],
          },

          {
            title: "Gateways",
            items: [
              "VoIP - FXO - FXS Gateway: SETU VFX",
              "VoIP - FXO - FXS Gateway: SETU VFXTH",
              "VoIP - PRI Gateway: SETU VTEP",
              "Universal Media Gateway Application: SARVAM UMG",
            ],
          },

          {
            title: "Deskphones",
            items: [
              "Entry Level IP Phone: SPARSH VP210",
              "Premium IP Phone: SPARSH VP510E",
              "Digital Key Phone: EON510",
            ],
          },

          {
            title: "Unified Communication Server",
            items: ["SARVAM UCS"],
          },

          {
            title: "Softphone",
            items: ["VARTA"],
          },
        ],
      },

      {
        name: "Networking",
        sections: [
          {
            title: "Network Products",
            items: [
              "WiFi Router",
              "Managed Switch",
              "PoE Switch",
              "Access Point",
              "Firewall",
            ],
          },
        ],
      },

      {
        name: "Intercom",
        sections: [
          {
            title: "IP Intercom",
            items: [
              "Indoor Monitor",
              "Outdoor Station",
              "Villa Station",
              "Master Station",
            ],
          },
        ],
      },

      {
        name: "EPABX",
        sections: [
          {
            title: "Telephony",
            items: ["IP PBX", "Analog PBX", "IP Phone", "Gateway"],
          },
        ],
      },
    ],
  },

  {
    title: "Services",
    categories: [
      {
        name: "Installation",
        sections: [
          {
            title: "Installation Services",
            items: [
              "CCTV Installation",
              "Fire Alarm Installation",
              "Networking",
              "Intercom Installation",
            ],
          },
        ],
      },
      {
        name: "AMC",
        sections: [
          {
            title: "Maintenance",
            items: [
              "Annual Maintenance",
              "Preventive Maintenance",
              "Emergency Support",
            ],
          },
        ],
      },
      {
        name: "Technical Support",
        sections: [
          {
            title: "Support",
            items: ["Remote Support", "Onsite Support", "Warranty Service"],
          },
        ],
      },
    ],
  },

  {
    title: "Software",
    categories: [
      {
        name: "ERP",
        sections: [
          {
            title: "Modules",
            items: ["Inventory", "HR", "Accounts", "CRM"],
          },
        ],
      },
      {
        name: "Billing",
        sections: [
          {
            title: "Billing Software",
            items: ["GST Billing", "Invoice", "Reports"],
          },
        ],
      },
      {
        name: "CRM",
        sections: [
          {
            title: "CRM Modules",
            items: ["Lead Management", "Customer Support", "Sales"],
          },
        ],
      },
    ],
  },

  {
    title: "Distribution",
    categories: [],
  },

  {
    title: "Support",
    categories: [],
  },

  {
    title: "About Us",
    categories: [],
  },

  {
    title: "Contact Us",
    categories: [],
  },
];

export default function Navigation() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const handleOpen = (event, menu) => {
    if (!menu.categories.length) return;

    setAnchorEl(event.currentTarget);
    setActiveMenu(menu);
    setActiveCategory(menu.categories[0]);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setActiveMenu(null);
    setActiveCategory(null);
  };

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "#fff",
          color: "#000",
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "center",
            gap: 3,
          }}
        >
          {menuData.map((menu) => (
            <Button
              key={menu.title}
              component={Link}
              to={`/${menu.title.toLowerCase().replace(/\s+/g, "-")}`}
              onMouseEnter={(e) => handleOpen(e, menu)}
              onClick={handleClose}
              endIcon={
                menu.categories.length ? <KeyboardArrowDownIcon /> : null
              }
              sx={{
                color: "#000",
                textTransform: "none",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {menu.title}
            </Button>
          ))}
        </Toolbar>
      </AppBar>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        disableRestoreFocus
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        PaperProps={{
          onMouseLeave: handleClose,
          sx: {
            width: "95vw",
            maxWidth: "1600px",
            minWidth: "1200px",
            mt: 1,
            p: 3,
            borderRadius: 2,
            boxShadow: 6,
          },
        }}
      >
        {activeMenu && (
          <Box
            sx={{
              display: "flex",
              width: "100%",
            }}
          >
            {/* Left Sidebar */}
            <Box
              sx={{
                width: 260,
                borderRight: "1px solid #e0e0e0",
                pr: 2,
              }}
            >
              <List sx={{ p: 0 }}>
                {activeMenu.categories.map((category) => (
                  <ListItemButton
                    key={category.name}
                    selected={activeCategory?.name === category.name}
                    onMouseEnter={() => setActiveCategory(category)}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      py: 1.5,
                      "&.Mui-selected": {
                        bgcolor: "#E3F2FD",
                      },
                      "&:hover": {
                        bgcolor: "#F5F5F5",
                      },
                    }}
                  >
                    <ListItemText
                      primary={category.name}
                      primaryTypographyProps={{
                        fontWeight: 600,
                        fontSize: 15,
                      }}
                    />

                    <KeyboardArrowRightIcon fontSize="small" />
                  </ListItemButton>
                ))}
              </List>
            </Box>

            {/* Right Section */}
            <Box
              sx={{
                flex: 1,
                pl: 4,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
                gap: 4,
              }}
            >
              {activeCategory?.sections?.map((section) => (
                <Box key={section.title}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#333",
                      mb: 2,
                      fontSize: 18,
                    }}
                  >
                    {section.title}
                  </Typography>

                  {section.items.map((item) => (
                    <Typography
                      key={item}
                      component={Link}
                      to={`/${activeMenu.title
                        .toLowerCase()
                        .replace(/\s+/g, "-")}/${item
                        .toLowerCase()
                        .replace(/[^a-z0-9 ]/gi, "")
                        .replace(/\s+/g, "-")}`}
                      onClick={handleClose}
                      sx={{
                        display: "block",
                        mb: 1.2,
                        color: "#666",
                        textDecoration: "none",
                        fontSize: 14,
                        transition: "0.3s",
                        "&:hover": {
                          color: "#1976d2",
                          pl: 1,
                        },
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Popover>
    </>
  );
}
