document.querySelectorAll('.lesson-card').forEach(card => {
    const header = card.querySelector('.lesson-header');
    const content = card.querySelector('.lesson-content');
    const icon = card.querySelector('.fa-chevron-down');
    
    header.addEventListener('click', function() {
        document.querySelectorAll('.lesson-card').forEach(otherCard => {
            if (otherCard !== card && otherCard.classList.contains('active')) {
                otherCard.classList.remove('active');
                otherCard.querySelector('.fa-chevron-down').classList.remove('fa-chevron-up');
            }
        });
        
        card.classList.toggle('active');
        icon.classList.toggle('fa-chevron-up');
    });
});

document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        
        const audioId = this.getAttribute('data-audio');
        const audio = document.getElementById(audioId);
        const icon = this.querySelector('i');

        document.querySelectorAll('audio').forEach(otherAudio => {
            if (otherAudio !== audio && !otherAudio.paused) {
                otherAudio.pause();
                otherAudio.currentTime = 0;
                otherAudio.parentElement.querySelector('.play-btn i').classList.remove('fa-pause');
                otherAudio.parentElement.querySelector('.play-btn i').classList.add('fa-play');
            }
        });
        
        if (audio.paused) {
            audio.play();
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
        } else {
            audio.pause();
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        }
       
        audio.onended = function() {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        };
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.lesson-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = (0.1 * index) + 's';
    });
});