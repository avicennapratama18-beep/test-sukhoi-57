const audioToggleBtn = document.getElementById('audio-toggle');
const heroVid = document.getElementById('hero-vid');

let isPlaying = false;

audioToggleBtn.addEventListener('click', () => {
    if (isPlaying) {
        heroVid.muted = true;
        audioToggleBtn.innerText = 'NYALAKAN AUDIO';
        audioToggleBtn.style.background = 'transparent';
        audioToggleBtn.style.color = '#fff';
    } else {
        heroVid.muted = false;
        audioToggleBtn.innerText = 'MATIKAN AUDIO';
        audioToggleBtn.style.background = '#fff';
        audioToggleBtn.style.color = '#000';
    }
    isPlaying = !isPlaying;
});

// Efek memudar untuk semua kotak "fade-target"
const elementsToFadeIn = document.querySelectorAll('.fade-target');

const observerFade = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

elementsToFadeIn.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)";
    observerFade.observe(el);
});
