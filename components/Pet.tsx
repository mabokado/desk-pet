import React, { useState, useEffect, useRef, useMemo } from 'react';
import { generateSprites, PetCustomization } from './pet-sprites';

// --- Constants ---
const PIXEL_SIZE = 4; // 4px per "dot"
const ANIMATION_SPEED_TICKS = 15;
const RANDOM_ACTION_CHANCE = 0.002;

type PetState = 'walking' | 'running' | 'sitting';

interface PetProps {
  customization: PetCustomization;
}

const Pet: React.FC<PetProps> = ({ customization }) => {
  const petSprites = useMemo(() => generateSprites(customization), [customization]);

  const petSize = useRef({
    width: petSprites.walking[0][0].length * PIXEL_SIZE,
    height: petSprites.walking[0].length * PIXEL_SIZE,
  });

  const positionRef = useRef({ 
    x: window.innerWidth / 2 - petSize.current.width / 2, 
    y: window.innerHeight / 2 - petSize.current.height / 2 
  });

  const velocityRef = useRef({ vx: 1.2, vy: 1.2 });
  const [renderPosition, setRenderPosition] = useState(positionRef.current);
  const [isFlipped, setIsFlipped] = useState(velocityRef.current.vx < 0);
  const [frame, setFrame] = useState(0);
  const [petState, setPetState] = useState<PetState>('walking');
  const stateTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    petSize.current = {
        width: petSprites[petState][0][0].length * PIXEL_SIZE,
        height: petSprites[petState][0].length * PIXEL_SIZE,
    }
  }, [petState, petSprites]);

  useEffect(() => {
    let animationFrameId: number;
    let frameCount = 0;

    const changeState = (newState: PetState, duration: number) => {
        if (stateTimeoutRef.current) clearTimeout(stateTimeoutRef.current);
        setPetState(newState);
        setFrame(0);

        stateTimeoutRef.current = window.setTimeout(() => {
            setPetState('walking');
            setFrame(0);
        }, duration);
    };

    const animate = () => {
      let { x, y } = positionRef.current;
      let { vx, vy } = velocityRef.current;
      const { width, height } = petSize.current;
      let currentSpeed = 1.2;

      switch (petState) {
        case 'sitting':
          vx = 0;
          vy = 0;
          break;
        case 'running':
          currentSpeed = 3.0;
          vx = Math.sign(vx) * currentSpeed;
          vy = Math.sign(vy) * currentSpeed;
          break;
        case 'walking':
        default:
          currentSpeed = 1.2;
          vx = Math.sign(vx) * currentSpeed;
          vy = Math.sign(vy) * currentSpeed;
          break;
      }

      const newX = x + vx;
      const newY = y + vy;

      if (newX <= 0 || newX + width >= window.innerWidth) {
        vx = -vx;
        setIsFlipped(vx < 0);
      }
      if (newY <= 0 || newY + height >= window.innerHeight) {
        vy = -vy;
      }

      if (petState !== 'sitting' && Math.random() < RANDOM_ACTION_CHANCE) {
        const action = Math.random();
        if (action < 0.4) {
          changeState('sitting', Math.random() * 3000 + 2000); // Sit for 2-5s
        } else if (action < 0.6) {
          changeState('running', Math.random() * 2000 + 1500); // Run for 1.5-3.5s
        } else {
            const angle = Math.random() * 2 * Math.PI;
            vx = Math.cos(angle) * currentSpeed;
            vy = Math.sin(angle) * currentSpeed;
            setIsFlipped(vx < 0);
        }
      }
      
      velocityRef.current = { vx, vy };
      positionRef.current = { x: x + vx, y: y + vy };
      
      setRenderPosition(positionRef.current);
      
      frameCount++;
      if (frameCount % (petState === 'running' ? ANIMATION_SPEED_TICKS / 2 : ANIMATION_SPEED_TICKS) === 0) {
        setFrame(prevFrame => (prevFrame + 1) % petSprites[petState].length);
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (stateTimeoutRef.current) clearTimeout(stateTimeoutRef.current);
    };
  }, [petState, petSprites]);

  const currentSpriteSet = petSprites[petState];
  const currentSprite = currentSpriteSet[frame % currentSpriteSet.length];
  const petWidthPixels = currentSprite[0].length;
  const petHeightPixels = currentSprite.length;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${renderPosition.x}px`,
        top: `${renderPosition.y}px`,
        width: `${petWidthPixels * PIXEL_SIZE}px`,
        height: `${petHeightPixels * PIXEL_SIZE}px`,
        transform: isFlipped ? 'scaleX(-1)' : 'scaleX(1)',
        imageRendering: 'pixelated',
      }}
    >
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${petWidthPixels}, 1fr)`,
        }}
      >
        {currentSprite.flat().map((pixel, index) => (
          <div
            key={index}
            style={{
              width: `${PIXEL_SIZE}px`,
              height: `${PIXEL_SIZE}px`,
              backgroundColor: pixel === 1 ? 'black' : 'transparent',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Pet;
