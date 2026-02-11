// script.js (link it in your HTML if you decide to use this code)
document.querySelector('.logo-container').addEventListener('mouseover', () => {
    document.querySelector('.logo-container').style.transform = 'scale(1.05)';
  });
  
  document.querySelector('.logo-container').addEventListener('mouseout', () => {
    document.querySelector('.logo-container').style.transform = 'scale(1)';
  });
  