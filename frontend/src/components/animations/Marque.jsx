export default function MarqueeScroll() {
  const text = "REACT  •  NODE  •  GOLANG  •  MONGODB  •  POSTGRES  •  REDIS  •  KAFKA  •  DEVOPS  •  GIT  •  GITHUB";

  return (
    <div className="w-full bg-slate-900 py-6 overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .marquee {
          display: flex;
          animation: marquee 40s linear infinite;
          white-space: nowrap;
          width: fit-content;
        }
        
        .marquee span {
          flex-shrink: 0;
        }
      `}</style>

      <div className="marquee">
        <span className="text-2xl font-bold tracking-wider text-blue-400 pr-12">{text}</span>
        <span className="text-2xl font-bold tracking-wider text-blue-400 pr-12">{text}</span>
      </div>
    </div>
  );
}