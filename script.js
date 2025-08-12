
document.addEventListener('DOMContentLoaded', () => {
    const dice = document.getElementById('dice');
    const resultDisplay = document.getElementById('result');

    // Mappings for dice faces to show specific numbers based on rotation
    // These values are somewhat arbitrary and tuned for visual effect.
    // A true 3D dice would require precise rotation for each face to show up.
    // We're simplifying by picking rotations that *look* like a roll.
    const rotations = {
        1: 'rotateX(0deg) rotateY(0deg)', // Front face
        2: 'rotateX(-90deg)',            // Bottom face
        3: 'rotateY(90deg)',             // Right face
        4: 'rotateY(-90deg)',            // Left face
        5: 'rotateX(90deg)',             // Top face
        6: 'rotateX(180deg) rotateY(0deg)' // Back face
    };

    let rolling = false; // To prevent multiple rolls while animating

    dice.addEventListener('click', () => {
        if (rolling) return;

        rolling = true;
        resultDisplay.textContent = 'Rolling...';

        // Generate a random number between 1 and 6
        const randomNumber = Math.floor(Math.random() * 6) + 1;

        // Apply a random, visually appealing rotation before settling
        // This makes the roll look more dynamic.
        // We add large random rotations to make it spin.
        const randomSpinX = Math.floor(Math.random() * 5 + 3) * 360; // 3-7 full spins
        const randomSpinY = Math.floor(Math.random() * 5 + 3) * 360; // 3-7 full spins

        // Map the randomNumber to a specific final rotation
        let finalRotation = '';
        switch (randomNumber) {
            case 1: finalRotation = `rotateX(${randomSpinX}deg) rotateY(${randomSpinY}deg) rotateZ(0deg)`; break;
            case 2: finalRotation = `rotateX(${randomSpinX + 90}deg) rotateY(${randomSpinY}deg) rotateZ(0deg)`; break;
            case 3: finalRotation = `rotateX(${randomSpinX}deg) rotateY(${randomSpinY - 90}deg) rotateZ(0deg)`; break;
            case 4: finalRotation = `rotateX(${randomSpinX}deg) rotateY(${randomSpinY + 90}deg) rotateZ(0deg)`; break;
            case 5: finalRotation = `rotateX(${randomSpinX - 90}deg) rotateY(${randomSpinY}deg) rotateZ(0deg)`; break;
            case 6: finalRotation = `rotateX(${randomSpinX + 180}deg) rotateY(${randomSpinY}deg) rotateZ(0deg)`; break;
        }

        // Apply initial spin transformation
        dice.style.transition = 'transform 0.1s ease-out'; // Quick start to spinning
        dice.style.transform = `translateZ(-50px) rotateX(${randomSpinX / 2}deg) rotateY(${randomSpinY / 2}deg)`;

        // After a brief moment, apply the full rolling animation
        setTimeout(() => {
            dice.style.transition = 'transform 1.5s cubic-bezier(0.68, -0.55, 0.27, 1.55)'; // The main bounce transition
            dice.style.transform = `translateZ(-50px) ${finalRotation}`;
        }, 50); // Small delay to let the initial spin apply

        // Wait for the animation to complete before updating result and allowing new roll
        dice.addEventListener('transitionend', () => {
            if (rolling) { // Ensure this only runs once per roll
                resultDisplay.textContent = `You rolled a ${randomNumber}!`;
                rolling = false;
            }
        }, { once: true }); // Use { once: true } to remove the event listener after it fires
    });
});
