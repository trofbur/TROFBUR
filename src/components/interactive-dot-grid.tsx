"use client";

import { useEffect, useRef } from "react";

export default function InteractiveDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let isZooming = false;
    let isRunning = false;

    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      radius: 180,
    };

    // Click ripple wave effect (made larger & more prominent)
    const clickWave = {
      x: -1000,
      y: -1000,
      radius: 0,
      maxRadius: 520,
      intensity: 0,
    };

    const dotSpacing = 30;
    const baseRadius = 1.2;
    const hoverRadius = 4.2;

    // Brand colors for interaction reaction
    const brandColors = [
      { r: 3, g: 100, b: 255 },   // #0364ff (Blue)
      { r: 255, g: 36, b: 16 },   // #ff2410 (Red)
      { r: 22, g: 196, b: 7 },    // #16c407 (Green)
    ];

    interface Dot {
      baseX: number;
      baseY: number;
      x: number;
      y: number;
      currentRadius: number;
      targetRadius: number;
      alpha: number;
      targetAlpha: number;
      colorIndex: number;
    }

    let dots: Dot[] = [];

    const render = () => {
      if (isZooming) {
        isRunning = false;
        return;
      }

      let isAnimating = false;

      // Smooth lerp mouse coordinates
      const dxMouse = mouse.targetX - mouse.x;
      const dyMouse = mouse.targetY - mouse.y;
      if (Math.abs(dxMouse) > 0.1 || Math.abs(dyMouse) > 0.1) {
        mouse.x += dxMouse * 0.15;
        mouse.y += dyMouse * 0.15;
        isAnimating = true;
      }

      // Animate click ripple wave with smoother/longer fade
      if (clickWave.intensity > 0) {
        clickWave.radius += (clickWave.maxRadius - clickWave.radius) * 0.1;
        clickWave.intensity -= 0.022;
        if (clickWave.intensity < 0) clickWave.intensity = 0;
        isAnimating = true;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        // Mouse interaction
        const dx = mouse.x - dot.baseX;
        const dy = mouse.y - dot.baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let pushX = 0;
        let pushY = 0;
        let targetR = baseRadius;
        let targetA = 0.28;
        let interaction = 0;

        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius);
          const angle = Math.atan2(dy, dx);
          const push = force * 10;
          pushX -= Math.cos(angle) * push;
          pushY -= Math.sin(angle) * push;

          targetR = baseRadius + force * (hoverRadius - baseRadius);
          targetA = 0.28 + force * 0.6;
          interaction = Math.max(interaction, force);
          isAnimating = true;
        }

        // Click ripple interaction (enhanced for clear visibility)
        if (clickWave.intensity > 0) {
          const cdx = clickWave.x - dot.baseX;
          const cdy = clickWave.y - dot.baseY;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
          const waveDist = Math.abs(cdist - clickWave.radius);

          if (waveDist < 120) {
            const waveFactor = (1 - waveDist / 120) * clickWave.intensity;
            const cAngle = Math.atan2(cdy, cdx);
            pushX += Math.cos(cAngle) * waveFactor * 26;
            pushY += Math.sin(cAngle) * waveFactor * 26;

            targetR = Math.max(targetR, baseRadius + waveFactor * 6.5);
            targetA = Math.max(targetA, 0.35 + waveFactor * 0.85);
            interaction = Math.max(interaction, waveFactor * 1.6);
            isAnimating = true;
          }
        }

        dot.x = dot.baseX + pushX;
        dot.y = dot.baseY + pushY;
        dot.targetRadius = targetR;
        dot.targetAlpha = targetA;

        const dr = dot.targetRadius - dot.currentRadius;
        const da = dot.targetAlpha - dot.alpha;

        if (Math.abs(dr) > 0.001 || Math.abs(da) > 0.001) {
          dot.currentRadius += dr * 0.2;
          dot.alpha += da * 0.2;
          isAnimating = true;
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.currentRadius, 0, Math.PI * 2);

        if (interaction > 0.01) {
          // Reacting to mouse or click: transition brightly to brand color
          const bc = brandColors[dot.colorIndex];
          const factor = Math.min(1, interaction * 1.4);
          const r = Math.round(bc.r);
          const g = Math.round(bc.g);
          const b = Math.round(bc.b);
          const activeAlpha = Math.max(dot.alpha, factor * 0.95);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${activeAlpha})`;
        } else {
          // Default resting state: black in white theme
          ctx.fillStyle = `rgba(0, 0, 0, ${dot.alpha})`;
        }

        ctx.fill();
      }

      if (isAnimating) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        isRunning = false;
      }
    };

    const triggerRender = () => {
      if (!isRunning && !isZooming) {
        isRunning = true;
        render();
      }
    };

    const initDots = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      dots = [];
      const cols = Math.floor(width / dotSpacing) + 1;
      const rows = Math.floor(height / dotSpacing) + 1;

      const offsetX = (width - (cols - 1) * dotSpacing) / 2;
      const offsetY = (height - (rows - 1) * dotSpacing) / 2;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const baseX = offsetX + i * dotSpacing;
          const baseY = offsetY + j * dotSpacing;
          dots.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            currentRadius: baseRadius,
            targetRadius: baseRadius,
            alpha: 0.28,
            targetAlpha: 0.28,
            colorIndex: (i + j) % 3,
          });
        }
      }

      triggerRender();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      triggerRender();
    };

    const handleMouseLeave = () => {
      mouse.targetX = -1000;
      mouse.targetY = -1000;
      triggerRender();
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      clickWave.x = e.clientX - rect.left;
      clickWave.y = e.clientY - rect.top;
      clickWave.radius = 0;
      clickWave.intensity = 1;
      triggerRender();
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        mouse.targetX = touch.clientX - rect.left;
        mouse.targetY = touch.clientY - rect.top;

        clickWave.x = mouse.targetX;
        clickWave.y = mouse.targetY;
        clickWave.radius = 0;
        clickWave.intensity = 1;
        triggerRender();
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        mouse.targetX = touch.clientX - rect.left;
        mouse.targetY = touch.clientY - rect.top;
        triggerRender();
      }
    };

    const handleTouchEnd = () => {
      mouse.targetX = -1000;
      mouse.targetY = -1000;
      triggerRender();
    };

    // Ultra-optimized resize & zoom handler
    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      isZooming = true;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      isRunning = false;

      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        isZooming = false;
        initDots();
      }, 300);
    };

    window.addEventListener("resize", handleResize);
    window.visualViewport?.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("click", handleClick);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);
    document.addEventListener("mouseleave", handleMouseLeave);

    initDots();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.visualViewport?.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearTimeout(resizeTimer);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none z-0"
      style={{
        opacity: 1,
        transform: "translateZ(0)",
        willChange: "transform",
      }}
    />
  );
}
