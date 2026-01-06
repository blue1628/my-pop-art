document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const closeBtn = document.getElementById('lightbox-close');

    // 1. 判断当前页面并渲染内容
    if (galleryGrid) {
        if (window.location.pathname.includes('illustration')) {
            renderGallery(portfolioData.illustration);
        } else if (window.location.pathname.includes('product')) {
            renderGallery(portfolioData.product);
        }
    }

    // 2. 渲染函数
    function renderGallery(items) {
        if (!items || items.length === 0) {
            galleryGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No artworks found. Please check js/data.js.</p>';
            return;
        }

        galleryGrid.innerHTML = items.map(item => `
            <div class="card-pop" onclick="openLightbox(${item.id})">
                <img src="${item.src}" alt="${item.title}" class="gallery-img" onerror="this.src='https://placehold.co/400x300?text=Missing+Image'">
                <div class="card-info">
                    <h3>${item.title}</h3>
                    <p>${item.year}</p>
                </div>
                <span class="hidden-desc hidden" style="display:none">${item.description}</span>
            </div>
        `).join('');
    }

    // 3. 将 openLightbox 挂载到全局
    window.openLightbox = function(id) {
        const allItems = [...(portfolioData.illustration || []), ...(portfolioData.product || [])];
        const item = allItems.find(i => i.id === id);

        if (item) {
            lightboxImg.src = item.src;
            lightboxTitle.textContent = item.title;
            lightboxDesc.textContent = item.description;
            lightbox.classList.remove('hidden');
        }
    };

    // 4. 关闭灯箱逻辑
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            lightbox.classList.add('hidden');
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.add('hidden');
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && !lightbox.classList.contains('hidden')) {
            lightbox.classList.add('hidden');
        }
    });
});