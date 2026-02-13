import confetti from 'canvas-confetti';

export const dispararConfeti = () => {
  // 1. Aumentamos el tamaño (scalar 4 es bastante grande y vistoso)
  const scalar = 4; 
  const heart = confetti.shapeFromText({ text: '❤️', scalar });

  const defaults = {
    spread: 360,
    ticks: 150,      // Más tiempo en pantalla (antes 60)
    gravity: 0.6,    // Caída un poco más natural
    decay: 0.98,     // Se frena más lento, viaja más lejos (antes 0.96)
    startVelocity: 30, // Más impulso inicial (antes 20)
    shapes: [heart],
    scalar
  };

  const shoot = () => {
    // Explosión central
    confetti({
      ...defaults,
      particleCount: 40,
    });

    // Ráfagas laterales para llenar la pantalla
    confetti({
      ...defaults,
      particleCount: 15,
      origin: { x: 0.2, y: 0.6 } // Lanza desde la izquierda
    });

    confetti({
      ...defaults,
      particleCount: 15,
      origin: { x: 0.8, y: 0.6 } // Lanza desde la derecha
    });
  };

  // Ejecutamos varias veces con pequeños retrasos para un efecto continuo
  setTimeout(shoot, 0);
  setTimeout(shoot, 200);
  setTimeout(shoot, 400);
};