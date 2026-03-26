const increaseButtonEl = document.querySelector('.counter_button--increase');
const counterValueEl = document.querySelector('.counter_value');
const decreaseButtonEl = document.querySelector(".counter_button--decrease");
const resetButtonEl = document.querySelector(".counter_reset-icon");
const titleEl = document.querySelector('.fancy-counter');  

const MAX = 5;
const MIN = 0;

function updateUI(value) {
    counterValueEl.textContent = value;

    if (value >= MAX) {
        titleEl.textContent = `Buy subscription now!`;
        increaseButtonEl.disabled = true;
        
        document.body.classList.add('counter--limit'); 
    } else {
        titleEl.textContent = "Fancy Counter";
        increaseButtonEl.disabled = false;
        document.body.classList.remove('counter--limit');
    }
}

resetButtonEl.addEventListener("click", () => updateUI(0));

increaseButtonEl.addEventListener('click', () => {
    const currentValue = Number(counterValueEl.textContent);
    if (currentValue < MAX) {
        updateUI(currentValue + 1);
    }
});

decreaseButtonEl.addEventListener('click', () => {
    const currentValue = Number(counterValueEl.textContent);
    if (currentValue > MIN) {
        updateUI(currentValue - 1);
    }
});


window.addEventListener('keydown', (event) => {
    const currentValue = Number(counterValueEl.textContent);

    
    switch (event.key) {
        case 'ArrowUp':
            if (currentValue < MAX) {
                updateUI(currentValue + 1);
            }
            break;

        case 'ArrowDown':
            if (currentValue > MIN) {
                updateUI(currentValue - 1);
            }
            break;

        case 'r':
        case 'R': 
            updateUI(0);
            break;
    }
});