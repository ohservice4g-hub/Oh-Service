document.querySelectorAll('.video-card').forEach(card => {
    card.addEventListener('click', function() {
        const videoUrl = this.getAttribute('data-video');
        const videoModal = document.getElementById('videoModal');
        const videoPlayer = document.getElementById('videoPlayer');
        
        videoPlayer.innerHTML = `<iframe src="${videoUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        
        videoModal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; 
    });
});

document.getElementById('closeModal').addEventListener('click', function() {
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    
    videoModal.style.display = 'none';
    videoPlayer.innerHTML = '';
    document.body.style.overflow = 'auto'; 
});

document.getElementById('videoModal').addEventListener('click', function(e) {
    if (e.target === this) {
        const videoModal = document.getElementById('videoModal');
        const videoPlayer = document.getElementById('videoPlayer');
        
        videoModal.style.display = 'none';
        videoPlayer.innerHTML = '';
        document.body.style.overflow = 'auto';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.video-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});