import "./index.css";
import { Composition } from "remotion";
import { MainVideo } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RealtyAIDemo"
        component={MainVideo}
        durationInFrames={1500} // 50 seconds (at 30fps)
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
