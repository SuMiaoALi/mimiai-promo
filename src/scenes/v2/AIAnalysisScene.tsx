import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../lib/constants";
import { notoSansJP, notoSansSC, inter } from "../../lib/fonts";

export const AIAnalysisScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Panel slide up
  const panelY = interpolate(frame, [0, 0.4 * fps], [120, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panelOpacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Header elements
  const headerOpacity = interpolate(frame, [0.2 * fps, 0.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sentence card
  const sentenceOpacity = interpolate(frame, [0.5 * fps, 0.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Vocab cards stagger
  const vocab1Opacity = interpolate(frame, [0.9 * fps, 1.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vocab1X = interpolate(frame, [0.9 * fps, 1.2 * fps], [80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vocab2Opacity = interpolate(frame, [1.2 * fps, 1.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vocab2X = interpolate(frame, [1.2 * fps, 1.5 * fps], [80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ask Mimi button
  const askOpacity = interpolate(frame, [1.8 * fps, 2.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const askScale = interpolate(frame, [1.8 * fps, 2.2 * fps], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Quick action chips
  const chipsOpacity = interpolate(frame, [2.3 * fps, 2.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #0D1B2A 0%, ${COLORS.darkBg} 100%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 280,
      }}
    >
      {/* Background AI glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.brandGreen}10 0%, transparent 70%)`,
          top: 400,
        }}
      />

      {/* Panel */}
      <div
        style={{
          width: 920,
          borderRadius: 40,
          background: COLORS.white,
          padding: "0",
          overflow: "hidden",
          transform: `translateY(${panelY}px)`,
          opacity: panelOpacity,
          boxShadow: `0 20px 60px rgba(0,0,0,0.3)`,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "28px 36px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #E2E8F0",
            opacity: headerOpacity,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 28, color: COLORS.brandGreen }}>✦</span>
            <span
              style={{
                fontFamily: notoSansSC,
                fontSize: 32,
                fontWeight: 900,
                color: "#0F172A",
              }}
            >
              智能讲解
            </span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 20,
                background: COLORS.brandGreen,
              }}
            >
              <span
                style={{
                  fontFamily: notoSansSC,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                解析
              </span>
            </div>
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 20,
                background: "#F1F5F9",
              }}
            >
              <span
                style={{
                  fontFamily: inter,
                  fontSize: 20,
                  fontWeight: 600,
                  color: COLORS.grayDark,
                }}
              >
                Ask Mimi
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "24px 36px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Current sentence */}
          <div
            style={{
              padding: "20px 24px",
              borderRadius: 20,
              background: "#F8FAFC",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              opacity: sentenceOpacity,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 18, color: COLORS.brandGreen }}>📝</span>
              <span style={{ fontFamily: notoSansSC, fontSize: 18, color: COLORS.grayDark }}>
                当前句子
              </span>
            </div>
            <span
              style={{
                fontFamily: notoSansJP,
                fontSize: 28,
                fontWeight: 700,
                color: "#0F172A",
              }}
            >
              強くなれる理由を知った僕を連れて進め
            </span>
            <span
              style={{
                fontFamily: notoSansSC,
                fontSize: 22,
                color: COLORS.grayDark,
              }}
            >
              知道了变强的理由，带着我前进吧
            </span>
          </div>

          {/* Vocab label */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: vocab1Opacity }}>
            <span style={{ fontSize: 18 }}>📖</span>
            <span style={{ fontFamily: notoSansSC, fontSize: 20, fontWeight: 700, color: "#0F172A" }}>
              重点词汇 (2)
            </span>
          </div>

          {/* Vocab card 1 */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 16,
              border: `1px solid ${COLORS.brandGreen}30`,
              background: `${COLORS.brandGreen}08`,
              opacity: vocab1Opacity,
              transform: `translateX(${vocab1X}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
              <span style={{ fontFamily: notoSansJP, fontSize: 28, fontWeight: 900, color: COLORS.brandGreenDark }}>
                強く
              </span>
              <span style={{ fontFamily: notoSansJP, fontSize: 20, color: COLORS.grayDark }}>
                つよく
              </span>
              <span style={{ fontFamily: notoSansSC, fontSize: 20, fontWeight: 600, color: "#334155" }}>
                坚强地，强烈地
              </span>
            </div>
          </div>

          {/* Vocab card 2 */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 16,
              border: `1px solid ${COLORS.brandGreen}30`,
              background: `${COLORS.brandGreen}08`,
              opacity: vocab2Opacity,
              transform: `translateX(${vocab2X}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
              <span style={{ fontFamily: notoSansJP, fontSize: 28, fontWeight: 900, color: COLORS.brandGreenDark }}>
                理由
              </span>
              <span style={{ fontFamily: notoSansJP, fontSize: 20, color: COLORS.grayDark }}>
                りゆう
              </span>
              <span style={{ fontFamily: notoSansSC, fontSize: 20, fontWeight: 600, color: "#334155" }}>
                理由，原因
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Ask Mimi floating section */}
      <div
        style={{
          marginTop: 36,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          opacity: askOpacity,
          transform: `scale(${askScale})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              background: `linear-gradient(135deg, ${COLORS.brandGreen}, ${COLORS.brandGreenDark})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 24 }}>✦</span>
          </div>
          <span
            style={{
              fontFamily: inter,
              fontSize: 32,
              fontWeight: 800,
              color: COLORS.white,
            }}
          >
            Ask Mimi
          </span>
          <span
            style={{
              fontFamily: notoSansSC,
              fontSize: 22,
              color: COLORS.gray,
            }}
          >
            — AI 助教随时帮你
          </span>
        </div>

        {/* Quick action chips */}
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            justifyContent: "center",
            opacity: chipsOpacity,
          }}
        >
          {["💬 解释这句话", "📖 分析语法", "🔊 教我发音", "🌏 文化背景"].map(
            (label, i) => (
              <div
                key={i}
                style={{
                  padding: "12px 24px",
                  borderRadius: 24,
                  background: `${COLORS.darkBgLight}`,
                  border: `1px solid ${COLORS.grayDark}40`,
                }}
              >
                <span
                  style={{
                    fontFamily: notoSansSC,
                    fontSize: 22,
                    color: COLORS.white,
                  }}
                >
                  {label}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
