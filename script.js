document.addEventListener('DOMContentLoaded', () => {
    const temperatureInput = document.getElementById('temperature');
    const unitFromSelect = document.getElementById('unit-from');
    const unitToSelect = document.getElementById('unit-to');
    const convertBtn = document.getElementById('convert-btn');
    const clearBtn = document.getElementById('clear-btn');
    const errorMessage = document.getElementById('error-message');
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');

    // Make sure 'from' and 'to' units don't default to the same if we can help it
    unitFromSelect.addEventListener('change', () => {
        if (unitFromSelect.value === unitToSelect.value) {
            for (let i = 0; i < unitToSelect.options.length; i++) {
                if (unitToSelect.options[i].value !== unitFromSelect.value) {
                    unitToSelect.selectedIndex = i;
                    break;
                }
            }
        }
    });

    convertBtn.addEventListener('click', () => {
        const tempValue = temperatureInput.value.trim();
        
        // Validation for empty or invalid input
        if (tempValue === '' || isNaN(tempValue)) {
            errorMessage.classList.remove('hidden');
            resultContainer.classList.add('hidden');
            temperatureInput.classList.add('error-input');
            return;
        }

        errorMessage.classList.add('hidden');
        temperatureInput.classList.remove('error-input');
        
        const temp = parseFloat(tempValue);
        const unitFrom = unitFromSelect.value;
        const unitTo = unitToSelect.value;
        
        let result;
        let unitSymbol;

        // Conversion Logic
        if (unitFrom === unitTo) {
            result = temp;
        } else if (unitFrom === 'celsius' && unitTo === 'fahrenheit') {
            result = (temp * 9/5) + 32;
        } else if (unitFrom === 'fahrenheit' && unitTo === 'celsius') {
            result = (temp - 32) * 5/9;
        } else if (unitFrom === 'celsius' && unitTo === 'kelvin') {
            result = temp + 273.15;
        } else if (unitFrom === 'kelvin' && unitTo === 'celsius') {
            result = temp - 273.15;
        } else if (unitFrom === 'fahrenheit' && unitTo === 'kelvin') {
            result = (temp - 32) * 5/9 + 273.15;
        } else if (unitFrom === 'kelvin' && unitTo === 'fahrenheit') {
            result = (temp - 273.15) * 9/5 + 32;
        }

        // Determine symbol
        switch(unitTo) {
            case 'celsius': unitSymbol = '°C'; break;
            case 'fahrenheit': unitSymbol = '°F'; break;
            case 'kelvin': unitSymbol = 'K'; break;
        }

        // Display result (rounded to 2 decimal places to avoid overly long strings)
        const roundedResult = Math.round(result * 100) / 100;

        // Trigger animation reflow
        resultContainer.classList.remove('hidden');
        resultContainer.style.animation = 'none';
        resultContainer.offsetHeight; /* trigger reflow */
        resultContainer.style.animation = null;

        resultText.textContent = `Converted Temperature: ${roundedResult}${unitSymbol}`;
    });

    clearBtn.addEventListener('click', () => {
        temperatureInput.value = '';
        errorMessage.classList.add('hidden');
        temperatureInput.classList.remove('error-input');
        resultContainer.classList.add('hidden');
        unitFromSelect.value = 'celsius';
        unitToSelect.value = 'fahrenheit';
        temperatureInput.focus();
    });

    // Enter key support
    temperatureInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            convertBtn.click();
        }
    });
});
