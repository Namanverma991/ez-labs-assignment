import React, { useEffect, useRef } from "react";

const Background = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    const colors = ["#f65314", "#7cbb00", "#00a1f1", "#ffbb00"]; // Microsoft logo colors
    const mouse = { x: null, y: null };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    class Ball {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 12 + 8;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.dx = (Math.random() - 0.5) * 1;
        this.dy = (Math.random() - 0.5) * 1;
        this.shadowBlur = 20;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = this.shadowBlur;
        ctx.fill();
      }

      update() {
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) this.dx = -this.dx;
        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) this.dy = -this.dy;

        this.x += this.dx;
        this.y += this.dy;

        // Mouse interaction
        if (mouse.x && mouse.y) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 100) {
            this.radius = Math.min(this.radius + 0.5, 20);
            this.shadowBlur = 35;
          } else {
            this.radius = Math.max(this.radius - 0.3, 8);
            this.shadowBlur = 20;
          }
        }

        this.draw();
      }
    }

    const BALL_COUNT = 50;
    const balls = [];
    for (let i = 0; i < BALL_COUNT; i++) balls.push(new Ball());

    const animate = () => {
      ctx.fillStyle = "#000"; // full black background
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      balls.forEach((ball) => ball.update());
      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("resize", setSize);
  }, []);

  return <canvas ref={canvasRef} className="background-canvas" />;
};

export default Background;
