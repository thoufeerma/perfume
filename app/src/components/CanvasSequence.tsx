import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './CanvasSequence.module.css';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 240;

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    
    if (!canvas || !context) return;

    // Set canvas dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Load all images
    const images: HTMLImageElement[] = [];
    const airpods = { frame: 1 };

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // Format: ezgif-frame-001.jpg
      const frameNumber = String(i).padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
      images.push(img);
    }

    // Function to render the current frame
    const render = () => {
      const img = images[airpods.frame - 1];
      if (img && img.complete) {
        // Clear canvas
        context.clearRect(0, 0, canvas.width, canvas.height);
        
        // Calculate scale and position to cover the canvas (like object-fit: cover)
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
        
        context.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    // Render the first frame once it loads
    images[0].onload = render;

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };
    window.addEventListener('resize', handleResize);

    // Create GSAP ScrollTrigger
    const scrollTrigger = gsap.to(airpods, {
      frame: FRAME_COUNT,
      snap: 'frame',
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5, // Smooth scrubbing
        onUpdate: render,
      },
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      scrollTrigger.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.wrapper}>
      <div className={styles.stickyContainer}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
    </div>
  );
}
