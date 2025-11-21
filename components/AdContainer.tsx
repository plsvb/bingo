import React from 'react';

interface AdContainerProps {
  testLabel?: string;
}

/**
 * This component reserves space for AdMob banners.
 * In a real Capacitor build, the webview is resized or the ad overlays this area.
 */
export const AdContainer: React.FC<AdContainerProps> = ({ testLabel = "ADVERTISEMENT SPACE" }) => {
  return (
    <div className="w-full bg-slate-950 border-t border-slate-800 flex items-center justify-center shrink-0 safe-bottom">
      {/* 
        Standard Banner Sizes:
        Phone: 320x50 usually, but we allocate flexible height.
        Adaptive banners usually take ~50-60px height.
      */}
      <div className="w-full h-[60px] flex items-center justify-center">
          <span className="text-[10px] font-mono text-slate-600 tracking-widest border border-slate-800 px-2 py-1 rounded">
            {testLabel}
          </span>
      </div>
    </div>
  );
};