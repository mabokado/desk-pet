// --- Type Definitions ---
type Sprite = number[][];
export interface PetCustomization {
  hair: 'short' | 'medium' | 'long';
  ears: 'pointy' | 'round' | 'floppy';
  tail: 'short' | 'long' | 'fluffy';
}

// --- Base Sprites ---
// These are the foundational shapes for each animation state.
// The base model is a cat with short hair, pointy ears, and no tail (tail is added by modifiers).
// Sprites are now 11x8 to accommodate the cat's shape.

const BASE_WALKING_1: Sprite = [
  [0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,1,0,1,0,0,0,0,0],
  [0,0,0,1,1,1,1,0,0,0,0],
  [0,0,1,1,1,1,1,1,0,0,0],
  [0,0,1,1,1,1,1,1,0,0,0],
  [0,0,0,0,1,1,0,1,1,0,0],
  [0,0,0,0,1,0,0,0,1,0,0],
  [0,0,0,0,0,0,0,0,0,0,0],
];
const BASE_WALKING_2: Sprite = [
  [0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,1,0,1,0,0,0,0,0],
  [0,0,0,1,1,1,1,0,0,0,0],
  [0,0,1,1,1,1,1,1,0,0,0],
  [0,0,1,1,1,1,1,1,0,0,0],
  [0,0,0,0,0,1,1,0,1,1,0],
  [0,0,0,0,0,0,1,0,0,1,0],
  [0,0,0,0,0,0,0,0,0,0,0],
];

const BASE_RUNNING_1: Sprite = [
  [0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,1,0,1,0,0,0,0,0],
  [0,0,0,1,1,1,1,0,0,0,0],
  [0,0,1,1,1,1,1,1,1,0,0],
  [0,0,0,0,1,1,1,1,0,0,0],
  [0,0,0,1,1,0,0,0,1,1,0],
  [0,0,1,0,0,0,0,1,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0],
];
const BASE_RUNNING_2: Sprite = [
  [0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,1,0,1,0,0,0,0,0],
  [0,0,0,1,1,1,1,0,0,0,0],
  [0,0,1,1,1,1,1,1,1,0,0],
  [0,0,0,0,1,1,1,1,0,0,0],
  [0,0,0,0,0,1,1,0,1,1,0],
  [0,0,0,0,0,0,1,0,0,1,0],
  [0,0,0,0,0,0,0,0,0,0,0],
];

const BASE_SITTING: Sprite = [
  [0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,1,0,1,0,0,0,0,0],
  [0,0,0,1,1,1,1,0,0,0,0],
  [0,0,1,1,1,1,1,0,0,0,0],
  [0,1,1,1,1,1,1,1,0,0,0],
  [0,1,1,1,1,1,1,1,0,0,0],
  [0,0,1,1,0,1,1,1,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0],
];

// --- Modifier Functions ---
// These functions take a sprite and apply visual changes based on options.

const applyHair = (s: Sprite, type: PetCustomization['hair']): Sprite => {
  const sprite = s.map(row => [...row]); // Deep copy
  if (type === 'medium') {
    sprite[1][4] = 1; // Add a tuft on the head
  } else if (type === 'long') {
    sprite[1][4] = 1; // Add a tuft
    sprite[3][2] = 1; // Add cheek fluff
    sprite[4][2] = 1; // Add cheek fluff
  }
  return sprite;
};

const applyEars = (s: Sprite, type: PetCustomization['ears']): Sprite => {
  const sprite = s.map(row => [...row]);
  if (type === 'round') { // Default is pointy
    sprite[1][3] = 0; sprite[1][5] = 0; // remove pointy tips
    sprite[2][2] = 1; sprite[2][6] = 1; // add round sides
  } else if (type === 'floppy') {
    sprite[1][3] = 0; sprite[1][5] = 0; // remove pointy tips
    sprite[3][2] = 1; sprite[3][6] = 1; // add floppy sides
  }
  return sprite;
};

const applyTail = (s: Sprite, type: PetCustomization['tail']): Sprite => {
  const sprite = s.map(row => [...row]);
  if (type === 'short') {
      if (sprite[4] && sprite[4][8] !== undefined) sprite[4][8] = 1;
  } else if (type === 'long') {
      if (sprite[4]) { sprite[4][8] = 1; sprite[4][9] = 1; }
      if (sprite[5] && sprite[5][10] !== undefined) sprite[5][10] = 1;
  } else if (type === 'fluffy') {
      if (sprite[4]) { sprite[4][8] = 1; sprite[4][9] = 1; }
      if (sprite[5] && sprite[5][8] !== undefined) sprite[5][8] = 1;
  }
  return sprite;
};

const applySittingTail = (s: Sprite, type: PetCustomization['tail']): Sprite => {
    const sprite = s.map(row => [...row]);
    if (type === 'short') {
        if (sprite[5] && sprite[5][8] !== undefined) sprite[5][8] = 1;
    } else if (type === 'long') {
        if (sprite[5]) { sprite[5][8] = 1; sprite[5][9] = 1; }
        if (sprite[6] && sprite[6][9] !== undefined) sprite[6][9] = 1;
    } else if (type === 'fluffy') {
        if (sprite[4] && sprite[4][8] !== undefined) sprite[4][8] = 1;
        if (sprite[5]) { sprite[5][8] = 1; sprite[5][9] = 1; }
        if (sprite[6] && sprite[6][8] !== undefined) sprite[6][8] = 1;
    }
    return sprite;
};


// --- Generator Function ---
// This composes the final sprites by applying all selected modifiers.

export const generateSprites = (customization: PetCustomization) => {
  const { hair, ears, tail } = customization;
  
  const applyAll = (baseSprite: Sprite) => applyEars(applyHair(baseSprite, hair), ears);
  
  const walking_1 = applyTail(applyAll(BASE_WALKING_1), tail);
  const walking_2 = applyTail(applyAll(BASE_WALKING_2), tail);

  const running_1 = applyTail(applyAll(BASE_RUNNING_1), tail);
  const running_2 = applyTail(applyAll(BASE_RUNNING_2), tail);
  
  const sitting_1 = applySittingTail(applyAll(BASE_SITTING), tail);

  return {
    walking: [walking_1, walking_2],
    running: [running_1, running_2],
    sitting: [sitting_1],
  };
};
