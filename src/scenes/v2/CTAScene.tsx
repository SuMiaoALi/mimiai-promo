import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../lib/constants";
import { notoSansSC, inter } from "../../lib/fonts";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo icon
  const logoScale = interpolate(frame, [0, 0.5 * fps], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoOpacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Brand text
  const brandOpacity = interpolate(frame, [0.3 * fps, 0.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline
  const tagOpacity = interpolate(frame, [0.8 * fps, 1.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagY = interpolate(frame, [0.8 * fps, 1.2 * fps], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // URL
  const urlOpacity = interpolate(frame, [1.3 * fps, 1.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // CTA button
  const btnOpacity = interpolate(frame, [1.8 * fps, 2.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btnScale = interpolate(frame, [1.8 * fps, 2.2 * fps], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glow breathing
  const glowPhase = interpolate(frame, [0, 4 * fps], [0, Math.PI * 4], {
    extrapolateRight: "extend",
  });
  const glowOpacity = 0.25 + 0.15 * Math.sin(glowPhase);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 45%, #0D2818 0%, ${COLORS.darkBg} 70%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Glow circles */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.brandGreen}25 0%, transparent 70%)`,
          opacity: glowOpacity,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        {/* Logo icon */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 32,
            background: `linear-gradient(135deg, ${COLORS.brandGreen}, ${COLORS.brandGreenDark})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${logoScale})`,
            opacity: logoOpacity,
            boxShadow: `0 0 60px ${COLORS.brandGreen}40`,
          }}
        >
          <span
            style={{
              fontFamily: inter,
              fontSize: 48,
              fontWeight: 900,
              color: COLORS.white,
            }}
          >
            M
          </span>
        </div>

        {/* Brand text */}
        <div style={{ opacity: brandOpacity }}>
          <span
            style={{
              fontFamily: inter,
              fontSize: 80,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: -2,
            }}
          >
            Mimi
          </span>
          <span
            style={{
              fontFamily: inter,
              fontSize: 80,
              fontWeight: 900,
              color: COLORS.brandGreen,
              letterSpacing: -2,
            }}
          >
            AI
          </span>
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: tagOpacity,
            transform: `translateY(${tagY}px)`,
          }}
        >
          <span
            style={{
              fontFamily: notoSansSC,
              fontSize: 36,
              fontWeight: 400,
              color: COLORS.gray,
            }}
          >
            用喜欢的方式学语言
          </span>
        </div>

        {/* URL */}
        <div style={{ opacity: urlOpacity, marginTop: 8 }}>
          <span
            style={{
              fontFamily: inter,
              fontSize: 32,
              fontWeight: 600,
              color: COLORS.brandGreenLight,
              letterSpacing: 2,
            }}
          >
            mimiai.cloud
          </span>
        </div>

        {/* CTA Button */}
        <div
          style={{
            opacity: btnOpacity,
            transform: `scale(${btnScale})`,
            marginTop: 12,
          }}
        >
          <div
            style={{
              padding: "20px 64px",
              borderRadius: 60,
              background: `linear-gradient(135deg, ${COLORS.brandGreen}, ${COLORS.brandGreenDark})`,
              boxShadow: `0 4px 30px ${COLORS.brandGreen}50`,
            }}
          >
            <span
              style={{
                fontFamily: notoSansSC,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              免费体验 →
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
