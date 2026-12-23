import React, { useEffect, useState } from 'react';
import { FastForward, Terminal } from 'lucide-react';

interface BootSequenceProps {
  sceneReady: boolean;
  onComplete: () => void;
}

const BOOT_LOGS = [
  'BAY_04 // FIELD LAB INITIALIZING...',
  'MOUNTING ROS2 TELEMETRY & PBR SHADERS...',
  'CALIBRATING URC-2027 ROVER LIDAR & UAV LINK...',
  'MISSION BAY ONLINE — READY FOR EXPLORATION.',
];

export const BootSequence: React.FC<BootSequenceProps> = ({ sceneReady, onComplete }) => {
  const [progress, setProgress] = useState(18);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (sceneReady) {
          return Math.min(100, prev + 22);
        }
        return Math.min(82, prev + 9);
      });
    }, 110);
    return () => clearInterval(interval);
  }, [sceneReady]);

  useEffect(() => {
    if (progress >= 100 && sceneReady) {
      const t1 = setTimeout(() => setFading(true), 180);
      const t2 = setTimeout(() => onComplete(), 520);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [progress, sceneReady, onComplete]);

  const logIndex = Math.min(
    BOOT_LOGS.length - 1,
    Math.floor((progress / 100) * BOOT_LOGS.length)
  );

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0e14] px-6 transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md rounded-2xl border border-[#22d3ee]/30 bg-[#0d1117] p-6 shadow-[0_0_50px_rgba(34,211,238,0.12)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs text-[#22d3ee]">
            <Terminal className="h-4 w-4" />
            <span>RISHABH_RANA // OS_BOOT</span>
          </div>
          <span className="font-mono text-xs text-[#8b949e]">{progress}%</span>
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-[#22d3ee] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 space-y-1.5 font-mono text-xs">
          {BOOT_LOGS.slice(0, logIndex + 1).map((line, idx) => (
            <p
              key={line}
              className={idx === logIndex ? 'text-[#e6edf3]' : 'text-[#8b949e]'}
            >
              <span className="mr-2 text-[#22d3ee]">&gt;</span>
              {line}
            </p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-[#8b949e] transition hover:border-[#22d3ee] hover:text-[#22d3ee]"
          >
            <FastForward className="h-3.5 w-3.5" />
            Skip Boot
          </button>
        </div>
      </div>
    </div>
  );
};
