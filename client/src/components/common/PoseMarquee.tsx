// 彩度を落としたポーズ人たちが背景を横にテクテク流れる共通コンポーネント
export function PoseMarquee() {
  // 1セット分のポーズキャラ（4ポーズ）
  const renderSet = (prefix: string) => (
    <div className="marquee-group" key={prefix}>
      {/* 1. バンザイ */}
      <svg className="muted-pose-char" viewBox="0 0 100 140">
        <circle cx="50" cy="24" r="14" />
        <path d="M22 8 L38 45 L62 45 L78 8" strokeWidth="12" strokeLinecap="round" fill="none" />
        <rect x="36" y="42" width="28" height="44" rx="10" />
        <path d="M42 84 L32 130 M58 84 L68 130" strokeWidth="13" strokeLinecap="round" />
      </svg>
      {/* 2. グリコ */}
      <svg className="muted-pose-char" viewBox="0 0 100 140">
        <circle cx="50" cy="24" r="14" />
        <path d="M20 45 L38 48 L62 45 L82 12" strokeWidth="12" strokeLinecap="round" fill="none" />
        <rect x="36" y="42" width="28" height="44" rx="10" />
        <path d="M42 84 L35 130 M58 84 L80 105 L62 122" strokeWidth="13" strokeLinecap="round" fill="none" />
      </svg>
      {/* 3. 横傾きポーズ */}
      <svg className="muted-pose-char" viewBox="0 0 100 140">
        <circle cx="54" cy="24" r="14" />
        <path d="M18 28 L40 46 L64 46 L82 65" strokeWidth="12" strokeLinecap="round" fill="none" />
        <rect x="38" y="42" width="28" height="44" rx="10" />
        <path d="M44 84 L30 128 M58 84 L74 128" strokeWidth="13" strokeLinecap="round" />
      </svg>
      {/* 4. 反対グリコ */}
      <svg className="muted-pose-char" viewBox="0 0 100 140">
        <circle cx="50" cy="24" r="14" />
        <path d="M18 12 L38 45 L62 48 L80 45" strokeWidth="12" strokeLinecap="round" fill="none" />
        <rect x="36" y="42" width="28" height="44" rx="10" />
        <path d="M42 84 L20 105 L38 122 M58 84 L65 130" strokeWidth="13" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );

  return (
    <div className="pose-marquee-bg" aria-hidden="true">
      {/* 上段と下段で少しずらして横に流す */}
      <div className="marquee-row row-top">
        <div className="marquee-track">
          {renderSet("top-1")}
          {renderSet("top-2")}
          {renderSet("top-3")}
        </div>
      </div>
      <div className="marquee-row row-bottom">
        <div className="marquee-track reverse">
          {renderSet("bot-1")}
          {renderSet("bot-2")}
          {renderSet("bot-3")}
        </div>
      </div>
    </div>
  );
}