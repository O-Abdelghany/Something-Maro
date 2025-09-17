// This script is intended to be used on all pages.
document.addEventListener('DOMContentLoaded', () => {

    // Update Date and Time in Header
    const datetimeElement = document.getElementById('datetime');
    if (datetimeElement) {
        const updateDateTime = () => {
            const now = new Date();
            const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' };
            datetimeElement.textContent = now.toLocaleString('en-US', options).replace(' at', ',');
        };
        setInterval(updateDateTime, 1000);
        updateDateTime();
    }

    // Animate Critical Percentage (Only runs if the element exists on the page)
    const criticalPercentElement = document.getElementById('critical-percent');
    if (criticalPercentElement) {
        const targetPercent = 92;
        let currentPercent = 0;

        const animatePercentage = () => {
            if (currentPercent < targetPercent) {
                currentPercent++;
                criticalPercentElement.textContent = `${currentPercent}%`;
                requestAnimationFrame(animatePercentage);
            }
        };
        
        // Start animation after a short delay
        setTimeout(animatePercentage, 500);
    }
});