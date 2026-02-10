import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../lib/constants";
import { notoSansSC, inter } from "../../lib/fonts";

type ContentCard = {
  title: string;
  type: string;
  cover: string;
  lang: "🇯🇵" | "🇰🇷";
};

const CONTENTS: ContentCard[] = [
  {
    title: "Cry For Me",
    type: "J-POP",
    cover: "https://media.mimiai.cloud/9a0d2590-b5d8-4df3-95af-28b42ea1765d/covers/2c899786-d43d-4353-831d-8b9251e8bf21/frame_4.jpg",
    lang: "🇯🇵",
  },
  {
    title: "群青",
    type: "J-POP",
    cover: "https://media.mimiai.cloud/9a0d2590-b5d8-4df3-95af-28b42ea1765d/covers/9a3e4cdf-6401-4951-8385-90659352eaff/frame_1.jpg",
    lang: "🇯🇵",
  },
  {
    title: "你的名字",
    type: "日番",
    cover: "https://media.mimiai.cloud/9a0d2590-b5d8-4df3-95af-28b42ea1765d/covers/9b2d4f6a-dfd7-45e5-883f-06ec1a3c57a0/frame_1.jpg",
    lang: "🇯🇵",
  },
  {
    title: "鬼灭之刃",
    type: "日番",
    cover: "https://media.mimiai.cloud/9a0d2590-b5d8-4df3-95af-28b42ea1765d/covers/45f589aa-9fef-4026-b4d7-560af147c4cf/frame_4.jpg",
    lang: "🇯🇵",
  },
];

type LangBadge = {
  flag: string;
  name: string;
  status: string;
  color: string;
};

const LANGUAGES: LangBadge[] = [
  { flag: "🇯🇵", name: "日本語", status: "主打", color: "#EF4444" },
  { flag: "🇰🇷", name: "한국어", status: "已上线", color: "#8B5CF6" },
  { flag: "🇬🇧", name: "English", status: "Coming", color: "#3B82F6" },
];

export const ContentRichScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleOpacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cards stagger entrance
  const getCardAnim = (i: number) => {
    const delay = 0.15 * fps + i * 0.15 * fps;
    const opacity = interpolate(frame, [delay, delay + 0.25 * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const y = interpolate(frame, [delay, delay + 0.25 * fps], [40, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return { opacity, y };
  };

  // Language badges
  const langDelay = 1.2 * fps;
  const langOpacity = interpolate(frame, [langDelay, langDelay + 0.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const langY = interpolate(frame, [langDelay, langDelay + 0.4 * fps], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bottom tagline
  const tagDelay = 1.8 * fps;
  const tagOpacity = interpolate(frame, [tagDelay, tagDelay + 0.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.darkBg} 0%, #0A1628 100%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 340,
      }}
    >
      {/* Title */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          opacity: titleOpacity,
        }}
      >
        <span
          style={{
            fontFamily: notoSansSC,
            fontSize: 46,
            fontWeight: 900,
            color: COLORS.white,
          }}
        >
          听歌追番，沉浸学习
        </span>
        <span
          style={{
            fontFamily: notoSansSC,
            fontSize: 26,
            color: COLORS.gray,
          }}
        >
          J-POP · 日番 · 韩剧 · 更多内容持续上新
        </span>
      </div>

      {/* Content cards grid - 2x2 with real covers */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          justifyContent: "center",
          marginTop: 48,
          width: 860,
        }}
      >
        {CONTENTS.map((card, i) => {
          const { opacity, y } = getCardAnim(i);
          return (
            <div
              key={i}
              style={{
                width: 400,
                height: 230,
                borderRadius: 20,
                position: "relative",
                overflow: "hidden",
                opacity,
                transform: `translateY(${y}px)`,
              }}
            >
              {/* Cover image */}
              <Img
                src={card.cover}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.7) 100%)",
                }}
              />
              {/* Type badge */}
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  padding: "4px 12px",
                  borderRadius: 10,
                  background: "rgba(0,0,0,0.5)",
                  backdropFilter: "blur(4px)",
                }}
              >
                <span
                  style={{
                    fontFamily: notoSansSC,
                    fontSize: 16,
                    fontWeight: 600,
                    color: COLORS.white,
                  }}
                >
                  {card.lang} {card.type}
                </span>
              </div>
              {/* Title */}
              <div
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 20,
                  right: 20,
                }}
              >
                <span
                  style={{
                    fontFamily: card.title.match(/[a-zA-Z]/) ? inter : notoSansSC,
                    fontSize: 26,
                    fontWeight: 800,
                    color: COLORS.white,
                    textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                  }}
                >
                  {card.title}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Multi-language badges */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginTop: 44,
          opacity: langOpacity,
          transform: `translateY(${langY}px)`,
        }}
      >
        {LANGUAGES.map((lang, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 24px",
              borderRadius: 20,
              background: `${lang.color}15`,
              border: `1px solid ${lang.color}40`,
            }}
          >
            <span style={{ fontSize: 28 }}>{lang.flag}</span>
            <span
              style={{
                fontFamily: lang.name === "English" ? inter : notoSansSC,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              {lang.name}
            </span>
            <span
              style={{
                fontFamily: notoSansSC,
                fontSize: 16,
                fontWeight: 600,
                color: lang.color,
                padding: "2px 10px",
                borderRadius: 8,
                background: `${lang.color}20`,
              }}
            >
              {lang.status}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom tagline */}
      <div
        style={{
          position: "absolute",
          bottom: 340,
          opacity: tagOpacity,
        }}
      >
        <span
          style={{
            fontFamily: notoSansSC,
            fontSize: 26,
            color: COLORS.grayDark,
          }}
        >
          追番追剧听歌，边看边学，自然习得
        </span>
      </div>
    </AbsoluteFill>
  );
};
