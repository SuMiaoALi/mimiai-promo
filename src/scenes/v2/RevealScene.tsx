import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../lib/constants";
import { notoSansSC, inter } from "../../lib/fonts";

export const RevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Text fade + scale
  const textOpacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textScale = interpolate(frame, [0, 0.3 * fps], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo flash at end
  const logoOpacity = interpolate(frame, [0.6 * fps, 1 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoScale = interpolate(frame, [0.6 * fps, 1 * fps], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Green flash bg
  const flashOpacity = interpolate(frame, [0.5 * fps, 0.7 * fps, 1.2 * fps], [0, 0.15, 0.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: COLORS.darkBg,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Green flash overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 50%, ${COLORS.brandGreen}, transparent 70%)`,
          opacity: flashOpacity,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          padding: "0 60px",
        }}
      >
        {/* Question text */}
        <div
          style={{
            fontFamily: notoSansSC,
            fontSize: 52,
            fontWeight: 700,
            color: COLORS.brandGreenLight,
            textAlign: "center",
            lineHeight: 1.5,
            opacity: textOpacity,
            transform: `scale(${textScale})`,
          }}
        >
          如果歌词能
          <br />
          <span style={{ fontSize: 60, fontWeight: 900, color: COLORS.white }}>
            一词一句教你呢？
          </span>
        </div>

        {/* MimiAI Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: `linear-gradient(135deg, ${COLORS.brandGreen}, ${COLORS.brandGreenDark})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 40px ${COLORS.brandGreen}50`,
            }}
          >
            <span style={{ fontFamily: inter, fontSize: 24, fontWeight: 900, color: COLORS.white }}>
              M
            </span>
          </div>
          <span style={{ fontFamily: inter, fontSize: 40, fontWeight: 900, color: COLORS.white }}>
            Mimi
          </span>
          <span style={{ fontFamily: inter, fontSize: 40, fontWeight: 900, color: COLORS.brandGreen }}>
            AI
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
