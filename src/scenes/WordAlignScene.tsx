import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../lib/constants";
import { notoSansJP, notoSansSC, inter } from "../lib/fonts";

type WordData = {
  katakana: string;
  kanji: string;
  romaji: string;
};

const WORDS: WordData[] = [
  { katakana: "イタミ", kanji: "痛み", romaji: "itami" },
  { katakana: "ハ", kanji: "は", romaji: "ha" },
  { katakana: "ツギツギ", kanji: "次々", romaji: "tsugitsugi" },
  { katakana: "ト", kanji: "と", romaji: "to" },
  { katakana: "ワタクシ", kanji: "私", romaji: "watashi" },
  { katakana: "ノ", kanji: "の", romaji: "no" },
  { katakana: "ムネ", kanji: "胸", romaji: "mune" },
  { katakana: "ヲ", kanji: "を", romaji: "wo" },
];

const TRANSLATION = "痛苦不断地拥抱着我的胸膛";

const WordBlock: React.FC<{
  word: WordData;
  isActive: boolean;
  hasAppeared: boolean;
}> = ({ word, isActive, hasAppeared }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        padding: "8px 6px",
        borderRadius: 12,
        background: isActive ? `${COLORS.brandGreen}20` : "transparent",
        opacity: hasAppeared ? 1 : 0.15,
        minWidth: 60,
      }}
    >
      {/* Katakana */}
      <span
        style={{
          fontFamily: notoSansJP,
          fontSize: 22,
          color: isActive ? COLORS.brandGreenLight : COLORS.gray,
          fontWeight: 400,
        }}
      >
        {word.katakana}
      </span>
      {/* Kanji */}
      <span
        style={{
          fontFamily: notoSansJP,
          fontSize: 48,
          fontWeight: 900,
          color: isActive ? COLORS.white : COLORS.grayDark,
        }}
      >
        {word.kanji}
      </span>
      {/* Romaji */}
      <span
        style={{
          fontFamily: inter,
          fontSize: 18,
          color: isActive ? COLORS.brandGreenLight : COLORS.gray,
        }}
      >
        {word.romaji}
      </span>
    </div>
  );
};

export const WordAlignScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title fade in
  const titleOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Word-by-word highlight timing
  const wordInterval = 0.45 * fps; // each word highlighted for ~0.45s
  const wordStartFrame = 0.5 * fps; // start after 0.5s

  const activeWordIndex = Math.floor(
    interpolate(
      frame,
      [wordStartFrame, wordStartFrame + WORDS.length * wordInterval],
      [0, WORDS.length],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );

  // Translation fade in after all words
  const translationStart = wordStartFrame + WORDS.length * wordInterval;
  const translationOpacity = interpolate(
    frame,
    [translationStart, translationStart + 0.5 * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const translationY = interpolate(
    frame,
    [translationStart, translationStart + 0.5 * fps],
    [20, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Karaoke progress bar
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
        padding: "0 40px",
      }}
    >
      {/* Title label */}
      <div
        style={{
          position: "absolute",
          top: 520,
          opacity: titleOpacity,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 8,
            height: 32,
            borderRadius: 4,
            background: COLORS.brandGreen,
          }}
        />
        <span
          style={{
            fontFamily: notoSansSC,
            fontSize: 32,
            fontWeight: 700,
            color: COLORS.white,
          }}
        >
          逐词对齐 · 沉浸学习
        </span>
      </div>

      {/* Words grid - two rows */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          marginTop: -40,
        }}
      >
        {/* First row: words 0-3 */}
        <div style={{ display: "flex", gap: 8 }}>
          {WORDS.slice(0, 4).map((word, i) => (
            <WordBlock
              key={i}
              word={word}
              isActive={i === activeWordIndex}
              hasAppeared={i <= activeWordIndex}
            />
          ))}
        </div>
        {/* Second row: words 4-7 */}
        <div style={{ display: "flex", gap: 8 }}>
          {WORDS.slice(4).map((word, i) => (
            <WordBlock
              key={i + 4}
              word={word}
              isActive={i + 4 === activeWordIndex}
              hasAppeared={i + 4 <= activeWordIndex}
            />
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 620,
          width: 800,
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

      {/* Chinese translation */}
      <div
        style={{
          position: "absolute",
          bottom: 520,
          opacity: translationOpacity,
          transform: `translateY(${translationY}px)`,
        }}
      >
        <span
          style={{
            fontFamily: notoSansSC,
            fontSize: 36,
            color: COLORS.brandGreenLight,
            fontWeight: 400,
          }}
        >
          {TRANSLATION}
        </span>
      </div>
    </AbsoluteFill>
  );
};
