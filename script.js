document.addEventListener('DOMContentLoaded', () => {
    // Navigation Logic
    const sections = {
        landing: document.getElementById('landing'),
        intro: document.getElementById('intro'),
        greenFlags: document.getElementById('green-flags'),
        redFlags: document.getElementById('red-flags'),
        hgImpressions: document.getElementById('hg-impressions'),
        interests: document.getElementById('interests'),
        dateBooking: document.getElementById('date-booking'),
        finalScreen: document.getElementById('final-screen')
    };

    const buttons = {
        start: document.getElementById('start-btn'),
        introNext: document.getElementById('intro-next-btn'),
        greenFlagsNext: document.getElementById('green-flags-next-btn'),
        redFlagsNext: document.getElementById('red-flags-next-btn'),
        hgNext: document.getElementById('hg-next-btn'),
        interestsNext: document.getElementById('interests-next-btn')
    };

    const dateButtons = document.querySelectorAll('.date-card');
    const confirmationText = document.getElementById('confirmation-text');
    const wildcardContainer = document.getElementById('wildcard-input-container');
    const wildcardInput = document.getElementById('wildcard-input');
    const submitWildcard = document.getElementById('submit-wildcard');
    const flipCards = document.querySelectorAll('.flip-card');

    // Helper to switch screens
    function showScreen(screenId) {
        // Hide all screens
        Object.values(sections).forEach(section => {
            section.classList.remove('active');
            section.classList.add('hidden');
        });

        // Show target screen
        const target = sections[screenId];
        target.classList.remove('hidden');
        target.classList.add('active');

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Event Listeners for Navigation
    buttons.start.addEventListener('click', () => showScreen('intro'));
    buttons.introNext.addEventListener('click', () => showScreen('greenFlags'));
    buttons.greenFlagsNext.addEventListener('click', () => showScreen('redFlags'));
    buttons.redFlagsNext.addEventListener('click', () => showScreen('hgImpressions'));
    buttons.hgNext.addEventListener('click', () => showScreen('interests'));
    buttons.interestsNext.addEventListener('click', () => showScreen('dateBooking'));

    // Flip Card Logic
    flipCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // Handle Date Selection
    const wildcardPrompt = document.querySelector('#wildcard-input-container p');
    const footerText = document.querySelector('.small-print');

    dateButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedDate = btn.getAttribute('data-date');

            // Reset state
            wildcardContainer.classList.add('hidden');
            confirmationText.classList.remove('hidden');
            footerText.style.display = 'block'; // Ensure footer is visible by default

            if (selectedDate === 'Museum Date') {
                confirmationText.innerHTML = `You picked Museum.<br>Calm choice. I like it.`;
            } else if (selectedDate === 'Art Gallery') {
                confirmationText.innerHTML = `Art gallery date it is.<br>Feels like our kind of plan.`;
            } else if (selectedDate === 'Movie Date') {
                confirmationText.innerHTML = `Movie + opinions after.<br>As it should be.`;
            } else if (selectedDate === 'Wildcard') {
                confirmationText.innerHTML = `You picked <strong>The Wildcard</strong>. Bold move.`;
                wildcardContainer.classList.remove('hidden');
                wildcardPrompt.textContent = "so what are you thinking of? 👀";
                footerText.style.display = 'none'; // Hide footer for wildcard input step
            } else {
                confirmationText.innerHTML = `You picked <strong>${selectedDate}</strong>. Good choice.`;
            }

            showScreen('finalScreen');
        });
    });

    // Handle Wildcard Submission
    submitWildcard.addEventListener('click', () => {
        const customPlan = wildcardInput.value.trim();
        if (customPlan) {
            confirmationText.innerHTML = `You picked <strong>${customPlan}</strong>. <br>sounds good ngl`;
            wildcardContainer.classList.add('hidden');
            confirmationText.classList.remove('hidden');
            footerText.style.display = 'block'; // Show footer again for final confirmation
        } else {
            wildcardInput.placeholder = "Come on, give me something...";
            wildcardInput.focus();
        }
    });
});
