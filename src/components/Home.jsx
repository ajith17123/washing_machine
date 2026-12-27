import React, { useState, useEffect, useRef } from "react";
import "../assets/style/Home.css";

const CYCLES = [
  { id: "wash", label: "Wash", duration: 8 },
  { id: "rinse", label: "Rinse", duration: 6 },
  { id: "spin", label: "Spin", duration: 5 },
];

export default function Home() {
  const [running, setRunning] = useState(false);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(CYCLES[0].duration);
  const intervalRef = useRef(null);

  const activeCycle = CYCLES[cycleIndex];
  const isSpinning = running;
  const isHighSpeed = running && activeCycle.id === "spin";

  useEffect(() => {
    if (!running) return undefined;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev > 1) return prev - 1;

        setCycleIndex((prevIndex) => {
          const nextIndex = prevIndex + 1;
          if (nextIndex >= CYCLES.length) {
            setRunning(false);
            return 0;
          }
          setTimeLeft(CYCLES[nextIndex].duration);
          return nextIndex;
        });

        return prev;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running]);

  const handleToggle = () => {
    setRunning((prev) => !prev);
  };

  const handleReset = () => {
    setRunning(false);
    setCycleIndex(0);
    setTimeLeft(CYCLES[0].duration);
  };

  const totalDuration = CYCLES.reduce((sum, c) => sum + c.duration, 0);
  const elapsed =
    CYCLES.slice(0, cycleIndex).reduce((sum, c) => sum + c.duration, 0) +
    (activeCycle.duration - timeLeft);
  const progressPct = Math.min(100, (elapsed / totalDuration) * 100);

  return (
    <div className="wm-preview">
      <div className="wm-preview__stage">
        <div
          className={`wm-machine ${isSpinning ? "wm-machine--running" : ""} ${
            isHighSpeed ? "wm-machine--fast" : ""
          }`}
          style={{
            "--wm-width": "260px",
            "--wm-height": "320px",
            "--wm-body": "#7E8F7C",
          }}
        >
          <div className="wm-machine__body">
            <svg viewBox="0 0 232 50" className="wm-machine__svg-panel">
              {/* Separator line at bottom */}
              <line x1="0" y1="49" x2="232" y2="49" stroke="#5f6e5d" strokeWidth="2" />
              
              {/* Detergent drawer */}
              <rect x="5" y="10" width="55" height="26" rx="4" fill="#6d7d6b" stroke="#5a6859" strokeWidth="1.5" />
              <rect x="15" y="21" width="35" height="4" rx="1.5" fill="#4d594b" />
              
              {/* Digital LCD display showing status/timer */}
              <rect x="70" y="10" width="50" height="26" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
              <text x="95" y="27" fill="#11F2C2" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="bold" textAnchor="middle">
                {running 
                  ? `${String(Math.floor(timeLeft / 60)).padStart(2, "0")}:${String(timeLeft % 60).padStart(2, "0")}`
                  : "00:00"
                }
              </text>
              
              {/* Dial selector knob */}
              <circle cx="145" cy="23" r="12" fill="#6d7d6b" stroke="#5a6859" strokeWidth="1.5" />
              <circle cx="145" cy="23" r="8" fill="#e2e8f0" />
              {/* Dial pointer line rotates based on cycleIndex */}
              <line 
                x1="145" 
                y1="23" 
                x2="145" 
                y2="13" 
                stroke="#11F2C2" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                transform={`rotate(${running ? cycleIndex * 120 : 0}, 145, 23)`}
                style={{ transition: 'transform 0.4s ease' }} 
              />
              
              {/* Status LEDs / Indicator buttons */}
              {/* LED 1: Power/Running indicator (grows mint when active) */}
              <circle 
                cx="185" 
                cy="23" 
                r="4.5" 
                fill={running ? "#11F2C2" : "#4d594b"} 
                style={{ filter: running ? "drop-shadow(0 0 2px #11F2C2)" : "none", transition: "fill 0.3s ease" }}
              />
              
              {/* LED 2: Active phase / warning indicator (glows orange-red during active cycle, or green when ready/done) */}
              <circle 
                cx="205" 
                cy="23" 
                r="4.5" 
                fill={running ? "#fb923c" : "#4d594b"} 
                style={{ filter: running ? "drop-shadow(0 0 2px #fb923c)" : "none", transition: "fill 0.3s ease" }}
              />
            </svg>

            <div className="wm-machine__door-frame">
              <div className="wm-machine__door">
                <div className="wm-machine__glass">
                  <div className="wm-machine__drum">
                    <span className="wm-machine__cloth wm-machine__cloth--1" />
                    <span className="wm-machine__cloth wm-machine__cloth--2" />
                    <span className="wm-machine__cloth wm-machine__cloth--3" />
                    <span className="wm-machine__cloth wm-machine__cloth--4" />
                  </div>
                  <div className="wm-machine__glass-shine" />
                </div>
                <div className="wm-machine__door-ring" />
                <div className="wm-machine__handle" />
              </div>
            </div>

            <div className="wm-machine__feet">
              <span />
              <span />
            </div>
          </div>

          <div className="wm-machine__shadow" />
        </div>

        <div className="wm-controls">
          <div className="wm-buttons">
            <button
              type="button"
              className={`wm-btn wm-btn--primary ${running ? "wm-btn--stop" : ""}`}
              onClick={handleToggle}
            >
              {running ? "Pause" : "Start Cycle"}
            </button>
            <button type="button" className="wm-btn wm-btn--ghost" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
