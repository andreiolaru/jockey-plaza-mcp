// This file contains the code to be injected into the page as an actual script.

export function injectedScript() {
    console.log('Script executed on page load');
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM fully loaded');
    });
}
