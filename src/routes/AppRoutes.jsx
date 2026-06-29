import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Support from "../Pages/Support";
import NotFound from "../Pages/NotFound";
import Services from "../Pages/Services";
import Installation from "/src/Pages/Services/Installation";
import AMC from "/src/Pages/Services/AMC";
import Maintenance from "/src/Pages/Services/Maintenance";
import CCTV from "/src/Pages/Products/CCTV";
import BulletCamera from "../Pages/Products/VideoSurveillance/NetworkCameras/BulletCamera";
import MiniBulletCamera from "../Pages/Products/VideoSurveillance/NetworkCameras/MiniBulletCamera";
import DomeCamera from "../Pages/Products/VideoSurveillance/NetworkCameras/DomCamera";
import MiniDomeCamera from "../Pages/Products/VideoSurveillance/NetworkCameras/MiniDomCamera";
import TurretCamera from "../Pages/Products/VideoSurveillance/NetworkCameras/TurretCamera";
import PtzCamera from "../Pages/Products/VideoSurveillance/NetworkCameras/PTZCamera";
import ThermalCamera from "../Pages/Products/VideoSurveillance/NetworkCameras/ThermalCamera";
import AnprCamera from "../Pages/Products/VideoSurveillance/NetworkCameras/AnprCamera";
import NvrRecorder from "../Pages/Products/VideoSurveillance/Recorder/Nvr";
import DvrRecorder from "../Pages/Products/VideoSurveillance/Recorder/Dvr";
import HybridRecorder from "../Pages/Products/VideoSurveillance/Recorder/Hybrid";
import VideoManagementSystem from "../Pages/Products/VideoSurveillance/VideoMgtSoftware/Vms";

function AppRoutes() {
  return (
    <Routes>
      <Route path="*" element={<Home />} />
      {/* <Route path="/" exact={true} element={<Home />} /> */}
      <Route path="/support" element={<Support />} />
      <Route path="/about-us" element={<About />} />
      <Route path="/contact-us" element={<Contact />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/cctv-installation" element={<Installation />} />
      <Route path="/services/amc-installation" element={<AMC />} />
      <Route path="/services/maintenance" element={<Maintenance />} />
      {/*Products Details*/}

      <Route path="/products/bullet-camera" element={<BulletCamera />} />
      <Route
        path="/products/mini-bullet-camera"
        element={<MiniBulletCamera />}
      />
      <Route path="/products/dome-camera" element={<DomeCamera />} />
      <Route path="/products/mini-dome-camera" element={<MiniDomeCamera />} />
      <Route path="/products/turret-camera" element={<TurretCamera />} />
      <Route path="/products/ptz-camera" element={<PtzCamera />} />
      <Route path="/products/thermal-camera" element={<ThermalCamera />} />
      <Route path="/products/anpr-camera" element={<AnprCamera />} />
      <Route path="/products/nvr" element={<NvrRecorder />} />
      <Route path="/products/dvr" element={<DvrRecorder />} />
      <Route path="/products/hybrid-recorder" element={<HybridRecorder />} />
      <Route
        path="/products/vms-software"
        element={<VideoManagementSystem />}
      />

      {/* <Route path="/services/cctv-installation" element={<CCTV />} /> */}
      {/* Future Routes */}
      {/* <Route path="/products" element={<Products />} /> */}
      {/* <Route path="/services" element={<Services />} /> */}

      {/* 404 Page */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}

export default AppRoutes;
