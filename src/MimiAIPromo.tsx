import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { SCENE_DURATIONS, TRANSITION_DURATION } from "./lib/constants";
import { PainPointScene } from "./scenes/v2/PainPointScene";
import { RevealScene } from "./scenes/v2/RevealScene";
import { WordAlignShowScene } from "./scenes/v2/WordAlignShowScene";
import { TapWordScene } from "./scenes/v2/TapWordScene";
import { AIAnalysisScene } from "./scenes/v2/AIAnalysisScene";
import { ContentRichScene } from "./scenes/v2/ContentRichScene";
import { CTAScene } from "./scenes/v2/CTAScene";

export const MimiAIPromo: React.FC = () => {
  return (
    <TransitionSeries>
      {/* Scene 1: Pain point - "听了100遍日语歌，一句也不会说？" */}
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.painPoint}>
        <PainPointScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 2: Reveal - "如果歌词能一词一句教你呢？" + MimiAI flash */}
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.reveal}>
        <RevealScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 3: Magic moment - word-by-word karaoke alignment */}
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.wordAlign}>
        <WordAlignShowScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 4: Tap word - click to see definition */}
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.tapWord}>
        <TapWordScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 5: AI Analysis - smart parsing + Ask Mimi */}
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.aiAnalysis}>
        <AIAnalysisScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 6: Content rich - songs, anime, basics */}
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.contentRich}>
        <ContentRichScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 7: CTA */}
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.cta}>
        <CTAScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
