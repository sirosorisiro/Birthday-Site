function createConfetti() {
     const confetti = document.createElement('div');
     confetti.classList.add('confetti');
     confetti.style.left = Math.random() * 100 + 'vw' ;
     confetti.style.animationDuration = 3 + Math.random() * 2 + 's';
     document.body.appendChild(confetti);
     setTimeout(() => confetti.remove(), 5000);
}

setInterval(createConfetti, 200);


const popup = document.getElementById('popup');

document.getElementById('surpriseBtn').addEventListener('click', () => {
  popup.style.display = 'block';
  popup.classList.add('show');
});

document.getElementById('closePopup').addEventListener('click', () => {
  popup.style.display = 'none';
  popup.classList.remove('show');
});


function createSparkle() {
  const sparkle = document.createElement('div');
  sparkle.classList.add('sparkle');
  sparkle.style.left = Math.random() * window.innerWidth + 'px';
  sparkle.style.width = sparkle.style.height = (4 + Math.random() * 6) + 'px';
  const hue = Math.floor(Math.random() * 360);
  sparkle.style.background = `hsl(${hue}, 80%, 70%)`;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 2000);
}


setInterval(createSparkle, 150);