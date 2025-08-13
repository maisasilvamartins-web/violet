// Dados de exemplo dos trailers
const trailersData = [
    {
        id: 1,
        title: "Avatar: O Caminho da Água",
        category: "scifi",
        thumbnail: "https://via.placeholder.com/400x225/7c3aed/ffffff?text=Avatar+2",
        duration: "2:45",
        rating: 4.8,
        year: 2024,
        videoUrl: "https://www.youtube.com/embed/d9MyW72ELq0",
        description: "Jake Sully vive com sua nova família formada no planeta Pandora. Quando uma ameaça familiar retorna para terminar o que foi começado anteriormente."
    },
    {
        id: 2,
        title: "Guardians of the Galaxy Vol. 3",
        category: "action",
        thumbnail: "https://via.placeholder.com/400x225/7c3aed/ffffff?text=Guardians+3",
        duration: "2:30",
        rating: 4.9,
        year: 2024,
        videoUrl: "https://www.youtube.com/embed/u3V5KDHRQvk",
        description: "Peter Quill ainda está se recuperando da perda de Gamora quando ele reúne sua equipe para defender o universo."
    },
    {
        id: 3,
        title: "Oppenheimer",
        category: "drama",
        thumbnail: "https://via.placeholder.com/400x225/7c3aed/ffffff?text=Oppenheimer",
        duration: "3:00",
        rating: 4.7,
        year: 2024,
        videoUrl: "https://www.youtube.com/embed/uYPbbksJxIg",
        description: "A história do cientista americano J. Robert Oppenheimer e seu papel no desenvolvimento da bomba atômica."
    },
    {
        id: 4,
        title: "The Little Mermaid",
        category: "romance",
        thumbnail: "https://via.placeholder.com/400x225/7c3aed/ffffff?text=Little+Mermaid",
        duration: "2:15",
        rating: 4.5,
        year: 2024,
        videoUrl: "https://www.youtube.com/embed/kpGo2_d3oYE",
        description: "Uma jovem sereia faz um acordo com uma bruxa do mar para trocar sua bela voz por pernas humanas."
    },
    {
        id: 5,
        title: "The Nun II",
        category: "horror",
        thumbnail: "https://via.placeholder.com/400x225/7c3aed/ffffff?text=The+Nun+2",
        duration: "2:00",
        rating: 4.3,
        year: 2024,
        videoUrl: "https://www.youtube.com/embed/QF-oyCwaArU",
        description: "1956 - França. Um padre é assassinado. Um mal está se espalhando. A sequência do sucesso mundial."
    },
    {
        id: 6,
        title: "Fast X",
        category: "action",
        thumbnail: "https://via.placeholder.com/400x225/7c3aed/ffffff?text=Fast+X",
        duration: "2:40",
        rating: 4.6,
        year: 2024,
        videoUrl: "https://www.youtube.com/embed/32RAq6JzY-w",
        description: "Dom Toretto e sua família são alvos do filho vingativo de Hernan Reyes."
    }
];

// Elementos DOM
const featuredTrailers = document.getElementById('featuredTrailers');
const carouselTrack = document.getElementById('carouselTrack');
const videoModal = document.getElementById('videoModal');
const videoPlayer = document.getElementById('videoPlayer');
const videoTitle = document.getElementById('videoTitle');
const videoDescription = document.getElementById('videoDescription');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const categoryItems = document.querySelectorAll('.category-item');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Estado da aplicação
let currentCategory = 'all';
let carouselPosition = 0;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Função para criar card de trailer
function createTrailerCard(trailer, isCarousel = false) {
    const card = document.createElement('div');
    card.className = isCarousel ? 'carousel-item' : 'trailer-card';
    card.innerHTML = `
        <div class="trailer-card" data-id="${trailer.id}">
            <div class="trailer-thumbnail">
                <img src="${trailer.thumbnail}" alt="${trailer.title}">
                <div class="play-overlay">
                    <i class="fas fa-play-circle"></i>
                </div>
                <span class="duration">${trailer.duration}</span>
            </div>
            <div class="trailer-info">
                <h3 class="trailer-title">${trailer.title}</h3>
                <div class="trailer-meta">
                    <span class="year">${trailer.year}</span>
                    <span class="rating">
                        <i class="fas fa-star"></i> ${trailer.rating}
                    </span>
                </div>
            </div>
        </div>
    `;
    
    // Adicionar evento de clique
    card.querySelector('.trailer-card').addEventListener('click', () => {
        openVideoModal(trailer);
    });
    
    return card;
}

// Função para renderizar trailers em destaque
function renderFeaturedTrailers(category = 'all') {
    featuredTrailers.innerHTML = '';
    
    const filteredTrailers = category === 'all' 
        ? trailersData 
        : trailersData.filter(t => t.category === category);
    
    filteredTrailers.forEach(trailer => {
        featuredTrailers.appendChild(createTrailerCard(trailer));
    });
    
    // Animação de entrada
    featuredTrailers.querySelectorAll('.trailer-card').forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
    });
}

// Função para renderizar carousel
function renderCarousel() {
    carouselTrack.innerHTML = '';
    
    // Duplicar trailers para criar loop infinito
    const duplicatedTrailers = [...trailersData, ...trailersData];
    
    duplicatedTrailers.forEach(trailer => {
        carouselTrack.appendChild(createTrailerCard(trailer, true));
    });
}

// Função para abrir modal de vídeo
function openVideoModal(trailer) {
    videoPlayer.src = trailer.videoUrl;
    videoTitle.textContent = trailer.title;
    videoDescription.textContent = trailer.description;
    videoModal.classList.add('active');
    
    // Verificar se está nos favoritos
    const favoriteBtn = document.querySelector('.favorite-btn');
    if (favorites.includes(trailer.id)) {
        favoriteBtn.classList.add('active');
    } else {
        favoriteBtn.classList.remove('active');
    }
}

// Função para fechar modal
function closeVideoModal() {
    videoModal.classList.remove('active');
    videoPlayer.src = '';
}

// Função de busca
function searchTrailers() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm === '') {
        renderFeaturedTrailers(currentCategory);
        return;
    }
    
    const filteredTrailers = trailersData.filter(trailer => 
        trailer.title.toLowerCase().includes(searchTerm) ||
        trailer.description.toLowerCase().includes(searchTerm)
    );
    
    featuredTrailers.innerHTML = '';
    filteredTrailers.forEach(trailer => {
        featuredTrailers.appendChild(createTrailerCard(trailer));
    });
}

// Controles do carousel
function moveCarousel(direction) {
    const itemWidth = 250 + 24; // largura do item + gap
    const trackWidth = carouselTrack.scrollWidth / 2; // metade devido à duplicação
    
    if (direction === 'next') {
        carouselPosition -= itemWidth;
        if (Math.abs(carouselPosition) >= trackWidth) {
            carouselPosition = 0;
        }
    } else {
        carouselPosition += itemWidth;
        if (carouselPosition > 0) {
            carouselPosition = -trackWidth + itemWidth;
        }
    }
    
    carouselTrack.style.transform = `translateX(${carouselPosition}px)`;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedTrailers();
    renderCarousel();
});

// Fechar modal
document.querySelector('.close-modal').addEventListener('click', closeVideoModal);
videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        closeVideoModal();
    }
});

// Busca
searchBtn.addEventListener('click', searchTrailers);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchTrailers();
    }
});

// Menu hambúrguer
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Filtro por categoria
categoryItems.forEach(item => {
    item.addEventListener('click', () => {
        const category = item.dataset.category;
        currentCategory = category;
        
        // Atualizar visual das categorias
        categoryItems.forEach(cat => cat.classList.remove('active'));
        item.classList.add('active');
        
        renderFeaturedTrailers(category);
    });
});

// Controles do carousel
prevBtn.addEventListener('click', () => moveCarousel('prev'));
nextBtn.addEventListener('click', () => moveCarousel('next'));

// Auto-play carousel
setInterval(() => {
    moveCarousel('next');
}, 5000);

// Ações do vídeo
document.querySelector('.like-btn').addEventListener('click', function() {
    this.classList.toggle('active');
    
    // Animação de like
    const icon = this.querySelector('i');
    icon.style.transform = 'scale(1.3)';
    setTimeout(() => {
        icon.style.transform = 'scale(1)';
    }, 300);
});

document.querySelector('.favorite-btn').addEventListener('click', function() {
    this.classList.toggle('active');
    
    // Salvar nos favoritos
    const videoId = parseInt(videoPlayer.dataset.trailerId);
    if (this.classList.contains('active')) {
        if (!favorites.includes(videoId)) {
            favorites.push(videoId);
        }
    } else {
        favorites = favorites.filter(id => id !== videoId);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
});

document.querySelector('.share-btn').addEventListener('click', () => {
    if (navigator.share) {
        navigator.share({
            title: videoTitle.textContent,
            text: videoDescription.textContent,
            url: window.location.href
        });
    } else {
        // Fallback - copiar link
        navigator.clipboard.writeText(window.location.href);
        alert('Link copiado para a área de transferência!');
    }
});

// Newsletter
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulação de inscrição
    alert(`Obrigado por se inscrever! Enviaremos novidades para ${email}`);
    e.target.reset();
});

// Smooth scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Adicionar efeito parallax ao hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Lazy loading para imagens
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));