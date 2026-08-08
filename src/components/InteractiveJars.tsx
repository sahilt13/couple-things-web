import React, { useEffect, useRef, useState, useMemo } from 'react';
import Matter from 'matter-js';

const JAR_WIDTH = 180; // 120 * 1.5
const JAR_HEIGHT = 270; // 180 * 1.5

export default function InteractiveJars() {
  const engineRef = useRef<Matter.Engine | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeBodyRef = useRef<Matter.Body | null>(null);

  const [positions, setPositions] = useState<Record<string, { x: number; y: number; angle: number }>>({});

  const ballData = useMemo(() => {
    const balls = [];
    // The two partner colours from the app — lilac and lime. Amber and mauve
    // were from the retired six-colour picker and exist nowhere any more.
    const colors = ['#DDD0F5', '#E4EC80'];

    for (let i = 0; i < 20; i++) {
      balls.push({
        id: `ball_${i}`,
        color: colors[Math.floor(Math.random() * colors.length)],
        radius: 11.25 + Math.random() * 15, // Reduced to 75% of original (was 15 to 35)
        jarIndex: i < 10 ? 0 : 1 // 10 balls in Jar 0, 10 balls in Jar 1
      });
    }
    return balls;
  }, []);

  useEffect(() => {
    const engine = Matter.Engine.create();
    engine.gravity.y = 1.0; // Restored to 1.0 for better settling
    engineRef.current = engine;

    const wallOptions = { isStatic: true, friction: 0, restitution: 0.1 };

    // We position the two jars side by side with a gap.
    const jar0CenterX = 150;
    const jar1CenterX = 450;
    const jarCenterY = 220; // Adjusted for taller jars

    const createJarWalls = (centerX: number, centerY: number) => {
      const leftWall = Matter.Bodies.rectangle(centerX - JAR_WIDTH / 2 - 50, centerY - 200, 100, JAR_HEIGHT + 400, wallOptions);
      const rightWall = Matter.Bodies.rectangle(centerX + JAR_WIDTH / 2 + 50, centerY - 200, 100, JAR_HEIGHT + 400, wallOptions);
      const floor = Matter.Bodies.rectangle(centerX, centerY + JAR_HEIGHT / 2 + 200, JAR_WIDTH + 200, 400, {
        isStatic: true, friction: 0.5, restitution: 0.2
      });
      const leftCorner = Matter.Bodies.circle(centerX - JAR_WIDTH / 2 + 2, centerY + JAR_HEIGHT / 2 - 2, 2, wallOptions);
      const rightCorner = Matter.Bodies.circle(centerX + JAR_WIDTH / 2 - 2, centerY + JAR_HEIGHT / 2 - 2, 2, wallOptions);
      return [leftWall, rightWall, floor, leftCorner, rightCorner];
    };

    // A massive global floor to catch any balls that are thrown out of the jars
    // Placed at Y = 600 (height 400, top edge = 400).
    const globalFloor = Matter.Bodies.rectangle(300, 600, 3000, 400, { isStatic: true });
    // Global walls to keep balls inside the interactive area horizontally
    const globalLeftWall = Matter.Bodies.rectangle(-100, 200, 200, 1000, { isStatic: true });
    const globalRightWall = Matter.Bodies.rectangle(700, 200, 200, 1000, { isStatic: true });

    Matter.World.add(engine.world, [
      ...createJarWalls(jar0CenterX, jarCenterY),
      ...createJarWalls(jar1CenterX, jarCenterY),
      globalFloor,
      globalLeftWall,
      globalRightWall
    ]);

    const bodyMap: Record<string, Matter.Body> = {};
    ballData.forEach((b, i) => {
      const centerX = b.jarIndex === 0 ? jar0CenterX : jar1CenterX;
      // Stagger spawn height significantly so they don't explode from spawning inside each other
      const x = centerX + (Math.random() * 80 - 40);
      const y = jarCenterY - 100 - ((i % 10) * 50);
      const body = Matter.Bodies.circle(x, y, b.radius, {
        restitution: 0.6,
        friction: 0.005,
        frictionAir: 0.006,
        density: 0.003, // Halved density so larger balls aren't so heavy
      });
      bodyMap[b.id] = body;
      Matter.World.add(engine.world, body);
    });

    let frameId: number;

    const loop = () => {
      Matter.Engine.update(engine, 1000 / 60);

      const newPos: Record<string, { x: number; y: number; angle: number }> = {};
      for (const id in bodyMap) {
        const b = bodyMap[id];
        newPos[id] = { x: b.position.x, y: b.position.y, angle: b.angle };
      }
      setPositions(newPos);

      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      Matter.Engine.clear(engine);
    };
  }, [ballData]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!containerRef.current || !engineRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    // The container might be CSS scaled on mobile (e.g. scale: 0.55)
    // We must un-scale the touch coordinates to match the 600x440 Matter.js physics world
    const scale = rect.width / 600;
    const touchX = (e.clientX - rect.left) / scale;
    const touchY = (e.clientY - rect.top) / scale;

    let closest: Matter.Body | null = null;
    let minDist = Infinity;

    engineRef.current.world.bodies.forEach((b: any) => {
      if (!b.isStatic) {
        const dx = b.position.x - touchX;
        const dy = b.position.y - touchY;
        const dist = dx * dx + dy * dy;
        if (dist < minDist && dist < 2500) { // within 50px
          minDist = dist;
          closest = b;
        }
      }
    });

    if (closest) {
      activeBodyRef.current = closest;
      Matter.Body.setStatic(closest, true);
    } else {
      // Shake
      engineRef.current.world.bodies.forEach((b: Matter.Body) => {
        if (!b.isStatic) {
          // Reduced force to compensate for the newly reduced ball mass
          const forceMagY = 0.03 + Math.random() * 0.03;
          const forceMagX = (Math.random() - 0.5) * 0.02;
          Matter.Body.applyForce(b, b.position, { x: forceMagX, y: -forceMagY });
        }
      });
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (activeBodyRef.current && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const scale = rect.width / 600;
      const touchX = (e.clientX - rect.left) / scale;
      const touchY = (e.clientY - rect.top) / scale;
      Matter.Body.setPosition(activeBodyRef.current, { x: touchX, y: touchY });
    }
  };

  const handlePointerUp = () => {
    if (activeBodyRef.current) {
      Matter.Body.setStatic(activeBodyRef.current, false);
      activeBodyRef.current = null;
    }
  };

  return (
    <div className="animate-fade-in" style={{
      animationDelay: '0.4s',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '16px'
    }}>
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          width: '600px', // Wider container for larger jars
          height: '440px', // Taller container to fit labels
          position: 'relative',
          overflow: 'hidden',
          touchAction: 'none',
          cursor: 'grab'
        }}
      >
        {/* Render Jar 0 */}
        <JarView left={150 - JAR_WIDTH / 2} top={220 - JAR_HEIGHT / 2} label="Emotional" />

        {/* Render Jar 1 */}
        <JarView left={450 - JAR_WIDTH / 2} top={220 - JAR_HEIGHT / 2} label="Physical" />

        {/* Render Balls */}
        {ballData.map(b => (
          <PhysicsBall key={b.id} id={b.id} color={b.color} radius={b.radius} positions={positions} />
        ))}
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '10px' }}>
        Tap to shake the jars
      </p>
    </div>
  );
}

// Visual Jar Component perfectly mirroring React Native styles
function JarView({ left, top, label }: { left: number; top: number; label: string }) {
  return (
    <div style={{
      position: 'absolute',
      left: `${left}px`,
      top: `${top - 25}px`, // Adjust for lid height
      width: `${JAR_WIDTH}px`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      pointerEvents: 'none',
      zIndex: 1
    }}>
      <div style={{
        width: `${JAR_WIDTH - 18}px`, // 1.5x scaling
        height: '27px',
        backgroundColor: '#E5E7EB',
        border: '1.5px solid #9CA3AF',
        borderRadius: '9px',
        marginBottom: '-4px',
        zIndex: 10,
        boxShadow: '0 1px 1px rgba(0,0,0,0.15)'
      }} />
      <div style={{
        width: `${JAR_WIDTH - 42}px`,
        height: '15px',
        backgroundColor: 'rgba(180, 235, 245, 0.4)',
        borderTopLeftRadius: '3px',
        borderTopRightRadius: '3px',
        zIndex: 5
      }} />
      <div style={{
        width: `${JAR_WIDTH}px`,
        height: `${JAR_HEIGHT}px`,
        borderTopLeftRadius: '24px', // Scaled radii
        borderTopRightRadius: '24px',
        borderBottomLeftRadius: '36px',
        borderBottomRightRadius: '36px',
        backgroundColor: 'rgba(180, 235, 245, 0.35)',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: 'inset 0 -10px 20px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          position: 'absolute', top: '22px', left: '12px', width: '21px', height: `${JAR_HEIGHT * 0.65}px`,
          backgroundColor: 'rgba(255, 255, 255, 0.55)', borderRadius: '10px'
        }} />
        <div style={{
          position: 'absolute', top: '52px', right: '12px', width: '9px', height: `${JAR_HEIGHT * 0.4}px`,
          backgroundColor: 'rgba(255, 255, 255, 0.55)', borderRadius: '4px'
        }} />
      </div>
      <p style={{ marginTop: '18px', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '1rem' }}>{label}</p>
    </div>
  );
}

function PhysicsBall({ id, color, radius, positions }: { id: string, color: string, radius: number, positions: Record<string, { x: number; y: number; angle: number }> }) {
  const pos = positions[id];
  if (!pos) return null;

  return (
    <div style={{
      position: 'absolute',
      left: '0px',
      top: '0px',
      width: `${radius * 2}px`,
      height: `${radius * 2}px`,
      borderRadius: '50%',
      backgroundColor: color,
      pointerEvents: 'none',
      zIndex: 2,
      transform: `translate(${pos.x - radius}px, ${pos.y - radius}px) rotate(${pos.angle}rad)`,
      boxShadow: 'inset -2px -4px 8px rgba(0,0,0,0.2)'
    }}>
      <div style={{
        width: `${radius * 0.8}px`,
        height: `${radius * 0.5}px`,
        backgroundColor: 'rgba(255, 255, 255, 0.65)',
        borderRadius: `${radius}px`,
        marginTop: `${radius * 0.25}px`,
        marginLeft: `${radius * 0.25}px`,
        transform: 'rotate(-30deg)'
      }} />
    </div>
  );
}
