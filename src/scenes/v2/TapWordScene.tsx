import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../lib/constants";
import { notoSansJP, notoSansSC, inter } from "../../lib/fonts";

export const TapWordScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Lyric line visible from start
  const lineOpacity = interpolate(frame, [0, 0.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tap indicator animation
  const tapStart = 0.4 * fps;
  const tapScale = interpolate(frame, [tapStart, tapStart + 6, tapStart + 12], [0, 1.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tapOpacity = interpolate(frame, [tapStart, tapStart + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Card popup
  const cardStart = 0.7 * fps;
  const cardY = interpolate(frame, [cardStart, cardStart + 0.3 * fps], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardOpacity = interpolate(frame, [cardStart, cardStart + 0.25 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardScale = interpolate(frame, [cardStart, cardStart + 0.3 * fps], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Highlight glow on tapped word
  const glowOpacity = interpolate(frame, [tapStart, cardStart], [0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.darkBg} 0%, #0D1B2A 100%)`,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 48px",
      }}
    >
      {/* Feature label */}
      <div
        style={{
          position: "absolute",
          top: 440,
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: lineOpacity,
        }}
      >
        <span style={{ fontSize: 28, color: COLORS.brandGreen }}>👆</span>
        <span
          style={{
            fontFamily: notoSansSC,
            fontSize: 28,
            fontWeight: 700,
            color: COLORS.gray,
          }}
        >
          点击任意单词，即时释义
        </span>
      </div>

      {/* Lyric line */}
      <div
        style={{
          position: "absolute",
          top: 560,
          display: "flex",
          gap: 12,
          opacity: lineOpacity,
          flexWrap: "wrap",
          justifyContent: "center",
          padding: "0 60px",
        }}
      >
        {["強く", "なれる", "理由を", "知った", "僕を", "連れて", "進め"].map((kanji, i) => {
          const isTapped = i === 0; // 強く is the tapped word
          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                position: "relative",
              }}
            >
              {/* Glow behind tapped word */}
              {isTapped && (
                <div
                  style={{
                    position: "absolute",
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${COLORS.brandGreen}40 0%, transparent 70%)`,
                    top: -10,
                    opacity: glowOpacity,
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: notoSansJP,
                  fontSize: 52,
                  fontWeight: 900,
                  color: isTapped ? COLORS.brandGreenLight : COLORS.white,
                  position: "relative",
                }}
              >
                {kanji}
              </span>
            </div>
          );
        })}
      </div>

      {/* Tap ripple indicator */}
      <div
        style={{
          position: "absolute",
          top: 580,
          left: 170,
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: `3px solid ${COLORS.brandGreen}`,
          opacity: tapOpacity,
          transform: `scale(${tapScale})`,
        }}
      />

      {/* Popup card */}
      <div
        style={{
          position: "absolute",
          top: 720,
          width: 700,
          borderRadius: 28,
          background: COLORS.white,
          padding: "32px 36px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          opacity: cardOpacity,
          transform: `translateY(${cardY}px) scale(${cardScale})`,
          boxShadow: `0 16px 48px rgba(0,0,0,0.4)`,
        }}
      >
        {/* Word header */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <span
            style={{
              fontFamily: notoSansJP,
              fontSize: 48,
              fontWeight: 900,
              color: COLORS.brandGreenDark,
            }}
          >
            強く
          </span>
          <span
            style={{
              fontFamily: notoSansJP,
              fontSize: 28,
              color: COLORS.grayDark,
            }}
          >
            つよく
          </span>
        </div>

        {/* Meaning row */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              fontFamily: notoSansSC,
              fontSize: 28,
              fontWeight: 700,
              color: "#1E293B",
            }}
          >
            坚强地，强烈地
          </span>
          <span
            style={{
              fontFamily: inter,
              fontSize: 22,
              color: COLORS.grayDark,
            }}
          >
            tsuyoku
          </span>
        </div>

        {/* Example */}
        <div
          style={{
            padding: "12px 16px",
            borderRadius: 12,
            background: "#F1F5F9",
          }}
        >
          <span
            style={{
              fontFamily: notoSansSC,
              fontSize: 22,
              color: COLORS.grayDark,
            }}
          >
            強く生きる（坚强地活着）
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
