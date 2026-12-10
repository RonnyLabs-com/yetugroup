/*
 * Yetu Group — time-of-day hero.
 * The Nairobi timelapse is split into 40 stills (public/assets/frames/f01..f40.jpg,
 * 4 per second of the 10 s clip). Instead of playing the clip, we pick the
 * still that matches the visitor's real clock and cross-fade to the next one,
 * so the hero moves through dawn → day → sunset → night over a real day.
 * At night the whole page switches to dark mode.
 *
 * Testing: add ?time=21:30 to the URL, or use the clock chip in the hero.
 */
export const FRAME_COUNT = 40;
export const LAST = FRAME_COUNT - 1;
export const FRAME_W = 1280;
export const FRAME_H = 720;
export const frameSrc = (i: number) => `/assets/frames/f${String(i + 1).padStart(2, "0")}.jpg`;

// Real hour → frame index in the clip (linear between keys).
// Clip: 0 = dawn, ~12 = midday, ~23 = golden hour, ~27 = pink dusk,
// ~31 = blue hour, 36–39 = full night with moon.
const KEYS: [number, number][] = [
  [5.25, LAST], // pre-dawn: still night…
  [6.0, 0], //     …blending into first light (wraps from night frame to dawn frame)
  [7.5, 8], //     sunrise frames (4–9) land around 06:20–07:30
  [9.5, 10],
  [12.0, 12],
  [16.0, 18],
  [17.75, 22],
  [18.5, 25],
  [19.0, 28],
  [19.5, 31],
  [20.25, 35],
  [21.25, LAST],
];

// Dark mode between these hours (when the sky in the clip is properly dark).
export const DARK_FROM = 19.25;
export const DARK_UNTIL = 5.75;
export const isDark = (hour: number) => hour >= DARK_FROM || hour < DARK_UNTIL;

export const nowMinutes = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
};

export const fmt = (mins: number) => {
  const h = Math.floor(mins / 60) % 24, m = Math.floor(mins % 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

/** Two frame indices and the blend between them. */
export function framesFor(hour: number): { from: number; to: number; mix: number } {
  const first = KEYS[0], last = KEYS[KEYS.length - 1];
  if (hour >= last[0] || hour < first[0]) return { from: LAST, to: LAST, mix: 0 }; // deep night
  for (let k = 0; k < KEYS.length - 1; k++) {
    const [h0, f0] = KEYS[k], [h1, f1] = KEYS[k + 1];
    if (hour >= h0 && hour < h1) {
      const t = (hour - h0) / (h1 - h0);
      if (f0 > f1) return { from: f0, to: f1, mix: t }; // night → dawn wrap
      const pos = f0 + (f1 - f0) * t;
      const lo = Math.floor(pos);
      return { from: lo, to: Math.min(lo + 1, LAST), mix: pos - lo };
    }
  }
  return { from: LAST, to: LAST, mix: 0 };
}

export function phaseFor(h: number) {
  if (h >= 5.25 && h < 7) return "Sunrise";
  if (h >= 7 && h < 12) return "Morning";
  if (h >= 12 && h < 17.5) return "Afternoon";
  if (h >= 17.5 && h < 18.75) return "Sunset";
  if (h >= 18.75 && h < 19.75) return "Dusk";
  return "Night";
}

/** Inline script for <head>: sets the theme before first paint (no light flash at night). */
export const themeBootScript = `(function(){try{var q=new URLSearchParams(location.search).get("time"),m;
if(q&&/^\\d{1,2}:\\d{2}$/.test(q)){var p=q.split(":");m=(+p[0]%24)*60+Math.min(+p[1],59);}
else{var d=new Date();m=d.getHours()*60+d.getMinutes();}
var h=m/60;document.documentElement.dataset.theme=(h>=${DARK_FROM}||h<${DARK_UNTIL})?"dark":"light";}catch(e){}})();`;
