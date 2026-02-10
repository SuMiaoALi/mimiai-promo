import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../lib/constants";
import { notoSansSC, notoSansJP, inter } from "../lib/fonts";

export const ProductScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone slides up from bottom
  const phoneY = interpolate(frame, [0, 0.8 * fps], [600, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge pops in
  const badgeScale = interpolate(frame, [1.2 * fps, 1.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glow pulse
  const glowOpacity = interpolate(
    frame,
    [0, fps, 2 * fps, 3 * fps],
    [0, 0.3, 0.15, 0.3],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.darkBg} 0%, #0D2818 50%, ${COLORS.darkBg} 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Glow behind phone */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.brandGreen}40 0%, transparent 70%)`,
          opacity: glowOpacity,
        }}
      />

      {/* Phone mockup */}
      <div
        style={{
          transform: `translateY(${phoneY}px)`,
          opacity: phoneOpacity,
          width: 380,
          height: 780,
          borderRadius: 40,
          background: "#111827",
          border: `3px solid ${COLORS.grayDark}`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: `0 0 60px ${COLORS.brandGreen}30`,
        }}
      >
        {/* Status bar */}
        <div
          style={{
            height: 44,
            background: "#111827",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 8,
          }}
        >
          <div
            style={{
              width: 120,
              height: 28,
              borderRadius: 14,
              background: "#000",
            }}
          />
        </div>

        {/* Header */}
        <div
          style={{
            padding: "12px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: inter,
              fontSize: 16,
              fontWeight: 700,
              color: COLORS.white,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            Cry For Me (feat. Ami)
          </span>
        </div>

        {/* Preview badge */}
        <div
          style={{
            margin: "0 16px 8px",
            padding: "6px 12px",
            background: COLORS.brandGreen,
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{ fontFamily: notoSansSC, fontSize: 12, color: COLORS.white }}
          >
            预览模式
          </span>
          <span
            style={{
              fontFamily: notoSansSC,
              fontSize: 12,
              color: COLORS.white,
              background: "rgba(255,255,255,0.2)",
              padding: "2px 10px",
              borderRadius: 12,
            }}
          >
            + 加入我的库
          </span>
        </div>

        {/* Video area */}
        <div
          style={{
            margin: "0 16px",
            height: 200,
            borderRadius: 16,
            background: `linear-gradient(135deg, #8B3A4A 0%, #5C2434 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: "18px solid white",
                borderTop: "11px solid transparent",
                borderBottom: "11px solid transparent",
                marginLeft: 4,
              }}
            />
          </div>
        </div>

        {/* Lyrics area */}
        <div
          style={{
            padding: "16px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          {/* Furigana line */}
          <div
            style={{
              fontFamily: notoSansJP,
              fontSize: 11,
              color: COLORS.brandGreenLight,
              letterSpacing: 6,
            }}
          >
            イタミ ハ ツギツギ ト ワタクシ ノ
          </div>
          {/* Kanji line */}
          <div
            style={{
              fontFamily: notoSansJP,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: 4,
            }}
          >
            痛み は 次々 と 私 の
          </div>
          {/* Romaji line */}
          <div
            style={{
              fontFamily: inter,
              fontSize: 11,
              color: COLORS.gray,
              letterSpacing: 4,
            }}
          >
            itami ha tsugitsugi to watashi no
          </div>
          {/* Chinese translation */}
          <div
            style={{
              fontFamily: notoSansSC,
              fontSize: 16,
              color: COLORS.grayDark,
              marginTop: 8,
            }}
          >
            痛苦不断地拥抱着我的胸膛
          </div>
        </div>

        {/* Bottom controls */}
        <div
          style={{
            marginTop: "auto",
            padding: "12px 20px 24px",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
          }}
        >
          {["固定", "Mimi", "重复", "1x", "播放"].map((label) => (
            <div
              key={label}
              style={{
                fontFamily: notoSansSC,
                fontSize: 11,
                color:
                  label === "Mimi" ? COLORS.brandGreen : COLORS.grayDark,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  background:
                    label === "Mimi"
                      ? `${COLORS.brandGreen}20`
                      : "transparent",
                  margin: "0 auto 4px",
                }}
              />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* "MimiAI" badge floating */}
      <div
        style={{
          position: "absolute",
          top: 280,
          right: 120,
          transform: `scale(${badgeScale})`,
          background: COLORS.brandGreen,
          padding: "12px 24px",
          borderRadius: 20,
          boxShadow: `0 4px 20px ${COLORS.brandGreen}60`,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 24,
            fontWeight: 700,
            color: COLORS.white,
          }}
        >
          MimiAI
        </span>
      </div>
    </AbsoluteFill>
  );
};
