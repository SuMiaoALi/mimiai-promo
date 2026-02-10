// MimiAI Brand Colors
export const COLORS = {
  brandGreen: "#10B981",
  brandGreenLight: "#34D399",
  brandGreenDark: "#059669",
  darkBg: "#0F172A",
  darkBgLight: "#1E293B",
  white: "#F8FAFC",
  gray: "#94A3B8",
  grayDark: "#64748B",
};

// Video dimensions (9:16 vertical for short video)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

// v2 Scene durations in frames
export const SCENE_DURATIONS = {
  painPoint: Math.round(2.5 * FPS),  // 75 frames = 2.5s
  reveal: Math.round(1.5 * FPS),     // 45 frames = 1.5s
  wordAlign: 5 * FPS,                // 150 frames = 5s
  tapWord: 3 * FPS,                  // 90 frames = 3s
  aiAnalysis: Math.round(3.5 * FPS), // 105 frames = 3.5s
  contentRich: 3 * FPS,              // 90 frames = 3s
  cta: 4 * FPS,                      // 120 frames = 4s
};

export const TRANSITION_DURATION = 12; // frames

// Total duration accounting for transitions
export const TOTAL_DURATION =
  SCENE_DURATIONS.painPoint +
  SCENE_DURATIONS.reveal +
  SCENE_DURATIONS.wordAlign +
  SCENE_DURATIONS.tapWord +
  SCENE_DURATIONS.aiAnalysis +
  SCENE_DURATIONS.contentRich +
  SCENE_DURATIONS.cta -
  6 * TRANSITION_DURATION;
