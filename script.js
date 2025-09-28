// 1. Select the elements
const themeToggleButton = document.querySelector('#theme-toggle-button');
const bodyElement = document.querySelector('body');

// 2. Listen for a click on the button
themeToggleButton.addEventListener('click', () => {
  
  // 3. Toggle the .light-mode class on the body
  bodyElement.classList.toggle('light-mode');

  // 4. NEW: Make a decision based on the theme
  if (bodyElement.classList.contains('light-mode')) {
    // If the body now has the light-mode class...
    themeToggleButton.innerText = 'Switch to Dark Mode';
  } else {
    // Otherwise (if it's dark mode)...
    themeToggleButton.innerText = 'Switch to Light Mode';
  }
  
});

