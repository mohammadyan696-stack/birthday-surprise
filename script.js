function goToPage(number) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(`page${number}`).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('passwordForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const entered = document.getElementById('passwordInput').value.trim();
  const error = document.getElementById('passwordError');
  if (entered === '160') {
    error.textContent = '';
    document.getElementById('passwordInput').value = '';
    goToPage(3);
  } else {
    error.textContent = 'Wrong password. Try again 💛';
  }
});

/* Memory gallery lightbox */
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
document.querySelectorAll('.collage-card').forEach(card => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.full;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}
document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeLightbox();
});


/* Candle wish: microphone blow detection with a tap fallback. */
(() => {
  const page = document.getElementById('page0');
  const enableButton = document.getElementById('enableMicBtn');
  const blowButton = document.getElementById('blowButton');
  const status = document.getElementById('candleStatus');
  const instruction = document.getElementById('candleInstruction');
  let audioContext = null;
  let stream = null;
  let blown = false;
  let loudSince = 0;
  let animationFrame = 0;

  function blowOutCandle() {
    if (blown) return;
    blown = true;
    page.classList.add('blown');
    if (stream) stream.getTracks().forEach(track => track.stop());
    if (audioContext && audioContext.state !== 'closed') audioContext.close();
    cancelAnimationFrame(animationFrame);
    setTimeout(() => goToPage(1), 3300);
  }

  async function enableMicrophone() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      status.textContent = 'Microphone is not available here. Tap the candle option below instead.';
      return;
    }
    enableButton.disabled = true;
    enableButton.textContent = 'Listening...';
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioContext = new AudioContextClass();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      const samples = new Uint8Array(analyser.fftSize);
      enableButton.textContent = 'Microphone is ready ✓';
      instruction.textContent = 'Now gently blow towards your phone to put out the candle. 💙';
      status.textContent = 'Listening for your wish...';
      const listen = () => {
        if (blown) return;
        analyser.getByteTimeDomainData(samples);
        let sum = 0;
        for (let i = 0; i < samples.length; i++) {
          const value = (samples[i] - 128) / 128;
          sum += value * value;
        }
        const volume = Math.sqrt(sum / samples.length);
        if (volume > 0.075) {
          if (!loudSince) loudSince = performance.now();
          if (performance.now() - loudSince > 260) {
            blowOutCandle();
            return;
          }
        } else {
          loudSince = 0;
        }
        animationFrame = requestAnimationFrame(listen);
      };
      listen();
    } catch (error) {
      enableButton.disabled = false;
      enableButton.textContent = 'Try microphone again 🎙️';
      status.textContent = 'Microphone permission was not enabled. You can allow it or use the tap option.';
    }
  }

  enableButton.addEventListener('click', enableMicrophone);
  blowButton.addEventListener('click', blowOutCandle);
})();
