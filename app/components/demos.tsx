"use client";

import { formatTime, useAudioDuration, useDemoAudio, usePeaks } from "./audio";
import { PauseIcon, PlayIcon } from "./icons";

export type Demo = { id: string; src: string; kind: string; title: string; credits: string };
type Labels = { play: string; pause: string; seek: string };

/** A ruled index of voice demos; each row is its own player. */
export function DemoList({ demos, labels }: { demos: Demo[]; labels: Labels }) {
  return (
    <ul className="index">
      {demos.map((d) => (
        <AudioRow key={d.id} demo={d} labels={labels} />
      ))}
    </ul>
  );
}

/* Pressing a row lays her waveform across it and fills it as she speaks. */
function AudioRow({ demo, labels }: { demo: Demo; labels: Labels }) {
  const { current, playing, time, duration: liveDuration, toggle, seek } = useDemoAudio();
  const track = { id: demo.id, src: demo.src };
  const isCurrent = current === demo.id;
  const isPlaying = isCurrent && playing;
  const measured = useAudioDuration(demo.src);
  const duration = (isCurrent && liveDuration) || measured || 0;
  const peaks = usePeaks(demo.src, isCurrent);
  const tNow = isCurrent ? time : 0;
  const progress = duration ? Math.min(1, tNow / duration) : 0;

  return (
    <li className="row" data-current={isCurrent} data-playing={isPlaying}>
      <button
        type="button"
        className="row-btn"
        onClick={() => toggle(track)}
        aria-label={`${isPlaying ? labels.pause : labels.play}: ${demo.title}`}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <span className="row-kind">{demo.kind}</span>
      <span className="row-title">{demo.title}</span>
      <span className="row-credits">
        <span className="row-credits-text">{demo.credits}</span>
        <span className="row-wave">
          {peaks && peaks.length > 0 ? (
            <svg viewBox={`0 0 ${peaks.length * 4} 32`} preserveAspectRatio="none" aria-hidden="true">
              {peaks.map((p, i) => {
                const h = Math.max(3, p * 30);
                return (
                  <rect
                    key={i}
                    x={i * 4}
                    y={(32 - h) / 2}
                    width={2.4}
                    height={h}
                    className={i < Math.floor(progress * peaks.length) ? "on" : undefined}
                  />
                );
              })}
            </svg>
          ) : (
            <svg viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
              <rect x={0} y={15} width={100} height={2} />
              <rect x={0} y={14} width={progress * 100} height={4} className="on" />
            </svg>
          )}
          {isCurrent && duration > 0 && (
            <input
              type="range"
              min={0}
              max={duration}
              step={0.5}
              value={tNow}
              onChange={(e) => seek(track, Number(e.currentTarget.value))}
              aria-label={`${labels.seek}: ${demo.title}`}
              aria-valuetext={`${formatTime(tNow)} / ${formatTime(duration)}`}
            />
          )}
        </span>
      </span>
      <span className="row-len tnum">
        {isCurrent ? `${formatTime(tNow)} / ${formatTime(duration)}` : duration ? formatTime(duration) : " "}
      </span>
    </li>
  );
}
