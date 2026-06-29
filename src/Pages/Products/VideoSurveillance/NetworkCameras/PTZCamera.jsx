import CameraProduct from "../../../../components/CameraProducts";
import { cameraData } from "../../../../components/Data/cameraData";

export default function PtzCamera() {
  return <CameraProduct data={cameraData.ptz} />;
}
