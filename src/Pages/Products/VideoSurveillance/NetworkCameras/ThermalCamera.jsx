import CameraProduct from "../../../../components/CameraProducts";
import { cameraData } from "../../../../components/Data/cameraData";

export default function ThermalCamera() {
  return <CameraProduct data={cameraData.thermal} />;
}
