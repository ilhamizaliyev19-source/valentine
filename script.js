const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const mainGif = document.getElementById('mainGif');

// Movement logic for the "No" button
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// Celebration logic for the "Yes" button
yesBtn.addEventListener('click', () => {
    question.innerHTML = "Yay! See you then, Natalia! ❤️";
    
    // This is the cute "celebrating" GIF
    mainGif.src = "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2dxdDZlcjh1NDA2OTMwazNmamxpcGQ1N3M5MzhyY3BwdGxodzl3byZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/OfkGZ5H2H3f8Y/giphy.gif";
    
    // Hide the No button after clicking Yes
    noBtn.style.display = 'none';
});