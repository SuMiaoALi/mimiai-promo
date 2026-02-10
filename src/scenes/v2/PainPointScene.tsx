import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../lib/constants";
import { notoSansSC } from "../../lib/fonts";

export const PainPointScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Text: "追番听歌看韩剧"
  const line1 = "追番听歌看韩剧";
  const line1Chars = Math.floor(
    interpolate(frame, [0.15 * fps, 0.8 * fps], [0, line1.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Text: "一句也学不会？"
  const line2 = "一句也学不会？";
  const line2Opacity = interpolate(frame, [1 * fps, 1.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Y = interpolate(frame, [1 * fps, 1.4 * fps], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Emoji shake
  const shakePhase = interpolate(frame, [1.4 * fps, 2.2 * fps], [0, Math.PI * 6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = Math.sin(shakePhase) * 8;

  // Background subtle pulse
  const bgPulse = interpolate(frame, [0, 2.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% ${40 + bgPulse * 8}%, ${COLORS.darkBgLight} 0%, ${COLORS.darkBg} 70%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Decorative dim circle */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, #EF444412 0%, transparent 70%)`,
          top: 500,
          left: -100,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          padding: "0 60px",
        }}
      >
        {/* Line 1 - typewriter */}
        <div
          style={{
            fontFamily: notoSansSC,
            fontSize: 64,
            fontWeight: 900,
            color: COLORS.white,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          {line1.slice(0, line1Chars)}
          <span
            style={{
              opacity: Math.round(frame / 8) % 2 === 0 && line1Chars < line1.length ? 1 : 0,
              color: COLORS.brandGreen,
            }}
          >
            |
          </span>
        </div>

        {/* Line 2 - slam in */}
        <div
          style={{
            fontFamily: notoSansSC,
            fontSize: 64,
            fontWeight: 900,
            color: "#EF4444",
            textAlign: "center",
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
          }}
        >
          {line2}
        </div>

        {/* Emoji */}
        <div
          style={{
            fontSize: 72,
            opacity: line2Opacity,
            transform: `translateX(${shakeX}px)`,
            marginTop: 16,
          }}
        >
          😩
        </div>
      </div>
    </AbsoluteFill>
  );
};
