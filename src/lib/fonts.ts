import { loadFont as loadNotoSansJP } from "@remotion/google-fonts/NotoSansJP";
import { loadFont as loadNotoSansSC } from "@remotion/google-fonts/NotoSansSC";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

export const { fontFamily: notoSansJP } = loadNotoSansJP("normal", {
  weights: ["400", "700", "900"],
});

export const { fontFamily: notoSansSC } = loadNotoSansSC("normal", {
  weights: ["400", "700", "900"],
});

export const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "600", "700", "900"],
});
