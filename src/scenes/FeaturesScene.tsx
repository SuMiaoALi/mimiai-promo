import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../lib/constants";
import { notoSansSC } from "../lib/fonts";

type FeatureCard = {
  icon: string;
  title: string;
  desc: string;
};

const FEATURES: FeatureCard[] = [
  {
    icon: "♪",
    title: "听歌学日语",
    desc: "日语歌曲逐词对齐，边听边学",
  },
  {
    icon: "▶",
    title: "看番学日语",
    desc: "动漫视频同步字幕，沉浸体验",
  },
  {
    icon: "文",
    title: "逐词注音",
    desc: "假名·汉字·罗马音·中文四层对照",
  },
];

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.darkBg} 0%, #0A1628 100%)`,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 60px",
      }}
    >
      {/* Background decorative element */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.brandGreen}08 0%, transparent 70%)`,
          top: 200,
          right: -200,
        }}
      />

      {/* Section title */}
      <div
        style={{
          position: "absolute",
          top: 480,
          display: "flex",
          alignItems: "center",
          gap: 16,
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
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
          <span style={{ fontSize: 24, color: COLORS.white }}>✦</span>
        </div>
        <span
          style={{
            fontFamily: notoSansSC,
            fontSize: 40,
            fontWeight: 900,
            color: COLORS.white,
          }}
        >
          核心功能
        </span>
      </div>

      {/* Feature cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 28,
          marginTop: 160,
          width: "100%",
          maxWidth: 900,
        }}
      >
        {FEATURES.map((feature, i) => {
          const cardDelay = 0.5 * fps + i * 0.5 * fps;
          const cardX = interpolate(
            frame,
            [cardDelay, cardDelay + 0.5 * fps],
            [200, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const cardOpacity = interpolate(
            frame,
            [cardDelay, cardDelay + 0.4 * fps],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                padding: "28px 32px",
                borderRadius: 24,
                background: `linear-gradient(135deg, ${COLORS.darkBgLight}CC, ${COLORS.darkBgLight}80)`,
                border: `1px solid ${COLORS.brandGreen}20`,
                transform: `translateX(${cardX}px)`,
                opacity: cardOpacity,
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  background: `linear-gradient(135deg, ${COLORS.brandGreen}30, ${COLORS.brandGreen}10)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    color: COLORS.brandGreenLight,
                    fontFamily: notoSansSC,
                    fontWeight: 700,
                  }}
                >
                  {feature.icon}
                </span>
              </div>

              {/* Text */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span
                  style={{
                    fontFamily: notoSansSC,
                    fontSize: 32,
                    fontWeight: 700,
                    color: COLORS.white,
                  }}
                >
                  {feature.title}
                </span>
                <span
                  style={{
                    fontFamily: notoSansSC,
                    fontSize: 22,
                    color: COLORS.gray,
                  }}
                >
                  {feature.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
