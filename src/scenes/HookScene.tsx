import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../lib/constants";
import { notoSansSC } from "../lib/fonts";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background gradient pulse
  const bgPulse = interpolate(frame, [0, fps * 3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Main text typewriter effect
  const mainText = "还在死记硬背学日语？";
  const charsToShow = Math.floor(
    interpolate(frame, [0.3 * fps, 1.5 * fps], [0, mainText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const visibleText = mainText.slice(0, charsToShow);

  // Strikethrough on "死记硬背" (chars 2-5)
  const strikeProgress = interpolate(
    frame,
    [1.8 * fps, 2.3 * fps],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Subtitle fade in
  const subtitleOpacity = interpolate(
    frame,
    [2.2 * fps, 2.8 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Subtitle slide up
  const subtitleY = interpolate(frame, [2.2 * fps, 2.8 * fps], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Whole scene scale entrance
  const sceneScale = interpolate(frame, [0, 0.3 * fps], [1.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% ${40 + bgPulse * 10}%, ${COLORS.darkBgLight} 0%, ${COLORS.darkBg} 70%)`,
        justifyContent: "center",
        alignItems: "center",
        transform: `scale(${sceneScale})`,
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.brandGreen}15 0%, transparent 70%)`,
          top: 300,
          left: -100,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.brandGreen}10 0%, transparent 70%)`,
          bottom: 400,
          right: -50,
        }}
      />

      {/* Main text container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          padding: "0 60px",
        }}
      >
        {/* Main question text */}
        <div
          style={{
            fontFamily: notoSansSC,
            fontSize: 72,
            fontWeight: 900,
            color: COLORS.white,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          {/* "还在" */}
          <span>{visibleText.slice(0, 2)}</span>
          {/* "死记硬背" with strikethrough */}
          <span
            style={{
              position: "relative",
              display: "inline",
              color:
                strikeProgress > 0 && charsToShow > 2
                  ? COLORS.gray
                  : COLORS.white,
            }}
          >
            {visibleText.slice(2, 6)}
            {strikeProgress > 0 && charsToShow >= 6 && (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: "50%",
                  height: 6,
                  width: `${strikeProgress}%`,
                  background: "#EF4444",
                  borderRadius: 3,
                  transform: "translateY(-50%)",
                }}
              />
            )}
          </span>
          {/* "学日语？" */}
          <span>{visibleText.slice(6)}</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: notoSansSC,
            fontSize: 36,
            color: COLORS.brandGreenLight,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            textAlign: "center",
          }}
        >
          试试边听歌边学？
        </div>
      </div>
    </AbsoluteFill>
  );
};
