import "./SnowFall.css";

const flakes = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 47 + 13) % 100}%`,
  size: `${2 + ((index * 7) % 4)}px`,
  duration: `${9 + ((index * 11) % 13)}s`,
  delay: `-${(index * 17) % 22}s`,
  drift: `${((index * 19) % 41) - 20}px`,
  opacity: 0.35 + ((index * 13) % 60) / 100,
}));

export default function SnowFall() {
  return (
    <div className="snow-fall" aria-hidden="true">
      {flakes.map((flake, index) => (
        <span
          className="snow-fall__flake"
          key={index}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            "--snow-drift": flake.drift,
            opacity: flake.opacity,
          }}
        />
      ))}
    </div>
  );
}
