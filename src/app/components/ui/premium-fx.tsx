import * as React from "react";

export function AmbientParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-[10%] left-[10%] w-[420px] h-[420px] bg-primary/12 rounded-full blur-[110px]" />
      <div className="absolute bottom-[8%] right-[8%] w-[480px] h-[480px] bg-accent/8 rounded-full blur-[130px]" />
    </div>
  );
}
