import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../lib/constants";
import { notoSansJP, notoSansSC, inter } from "../../lib/fonts";

type WordData = {
  katakana: string;
  kanji: string;
  romaji: string;
};

const LYRIC_WORDS: WordData[] = [
  { katakana: "ツヨク", kanji: "強く", romaji: "tsuyoku" },
  { katakana: "ナレル", kanji: "なれる", romaji: "nareru" },
  { katakana: "リユウヲ", kanji: "理由を", romaji: "riyuu wo" },
  { katakana: "シッタ", kanji: "知った", romaji: "shitta" },
  { katakana: "ボクヲ", kanji: "僕を", romaji: "boku wo" },
  { katakana: "ツレテ", kanji: "連れて", romaji: "tsurete" },
  { katakana: "ススメ", kanji: "進め", romaji: "susume" },
];

const TRANSLATION = "知道了变强的理由，带着我前进吧";

const WordBlock: React.FC<{
  word: WordData;
  isActive: boolean;
  hasAppeared: boolean;
}> = ({ word, isActive, hasAppeared }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4,
      padding: "8px 4px",
      borderRadius: 12,
      background: isActive ? `${COLORS.brandGreen}25` : "transparent",
      border: isActive ? `2px solid ${COLORS.brandGreen}60` : "2px solid transparent",
      opacity: hasAppeared ? 1 : 0.15,
      minWidth: 56,
    }}
  >
    <span
      style={{
        fontFamily: notoSansJP,
        fontSize: 18,
        color: isActive ? COLORS.brandGreenLight : COLORS.gray,
        fontWeight: 400,
      }}
    >
      {word.katakana}
    </span>
    <span
      style={{
        fontFamily: notoSansJP,
        fontSize: 44,
        fontWeight: 900,
        color: isActive ? COLORS.white : COLORS.grayDark,
      }}
    >
      {word.kanji}
    </span>
    <span
      style={{
        fontFamily: inter,
        fontSize: 15,
        color: isActive ? COLORS.brandGreenLight : COLORS.gray,
      }}
    >
      {word.romaji}
    </span>
  </div>
);

export const WordAlignShowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone mockup slide up
  const phoneY = interpolate(frame, [0, 0.5 * fps], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Song title appearance
  const titleOpacity = interpolate(frame, [0.3 * fps, 0.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Word-by-word karaoke highlight
  const wordInterval = 0.4 * fps;
  const wordStartFrame = 0.8 * fps;
  const activeWordIndex = Math.floor(
    interpolate(
      frame,
      [wordStartFrame, wordStartFrame + LYRIC_WORDS.length * wordInterval],
      [0, LYRIC_WORDS.length],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );

  // Translation
  const translationStart = wordStartFrame + LYRIC_WORDS.length * wordInterval;
  const translationOpacity = interpolate(
    frame,
    [translationStart, translationStart + 0.4 * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Progress bar
  const progress = interpolate(
    frame,
    [wordStartFrame, translationStart],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.darkBg} 0%, #0D1B2A 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Phone mockup container */}
      <div
        style={{
          width: 920,
          borderRadius: 48,
          background: `linear-gradient(180deg, ${COLORS.darkBgLight} 0%, #141E30 100%)`,
          border: `2px solid ${COLORS.grayDark}30`,
          padding: "40px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
          transform: `translateY(${phoneY}px)`,
          opacity: phoneOpacity,
          boxShadow: `0 20px 80px rgba(0,0,0,0.5), 0 0 60px ${COLORS.brandGreen}10`,
        }}
      >
        {/* Top bar: song title + album art placeholder */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: titleOpacity,
          }}
        >
          {/* Album art placeholder */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 12,
              background: `linear-gradient(135deg, #7B2D26, #D4534B)`,
              flexShrink: 0,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: inter,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              紅蓮華 - LiSA（鬼灭之刃）
            </span>
            <span
              style={{
                fontFamily: notoSansSC,
                fontSize: 16,
                color: COLORS.gray,
              }}
            >
              正在播放 · 0:04
            </span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: `${COLORS.white}08` }} />

        {/* Words row 1 */}
        <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap" }}>
          {LYRIC_WORDS.slice(0, 4).map((word, i) => (
            <WordBlock
              key={i}
              word={word}
              isActive={i === activeWordIndex}
              hasAppeared={i <= activeWordIndex}
            />
          ))}
        </div>
        {/* Words row 2 */}
        <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap" }}>
          {LYRIC_WORDS.slice(4, 7).map((word, i) => (
            <WordBlock
              key={i + 4}
              word={word}
              isActive={i + 4 === activeWordIndex}
              hasAppeared={i + 4 <= activeWordIndex}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: "100%",
            height: 4,
            borderRadius: 2,
            background: `${COLORS.white}10`,
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              borderRadius: 2,
              background: `linear-gradient(90deg, ${COLORS.brandGreen}, ${COLORS.brandGreenLight})`,
            }}
          />
        </div>

        {/* Translation */}
        <div style={{ textAlign: "center", opacity: translationOpacity }}>
          <span
            style={{
              fontFamily: notoSansSC,
              fontSize: 30,
              color: COLORS.brandGreenLight,
            }}
          >
            {TRANSLATION}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
