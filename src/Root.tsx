import "./index.css";
import { Composition } from "remotion";
import { MimiAIPromo } from "./MimiAIPromo";
import { VIDEO_WIDTH, VIDEO_HEIGHT, FPS, TOTAL_DURATION } from "./lib/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MimiAIPromo"
        component={MimiAIPromo}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
