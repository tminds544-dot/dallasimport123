function renderProducts(filter = "all") {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = "";

    // fallback if allProducts is not defined
    const data = typeof allProducts !== 'undefined' ? allProducts : [];

    const filtered = filter === "all"
        ? data
        : data.filter(p => p.league === filter);

    // Se houver muitos produtos, limitar para não travar o navegador
    const DISPLAY_LIMIT = 48;
    const displayList = filtered.slice(0, DISPLAY_LIMIT);

    displayList.forEach(product => {
        const card = document.createElement('div');
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.path}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="category">${product.team}</span>
                <h4>${product.name}</h4>
                <p class="price">R$ 349,90</p>
            </div>
        `;
        grid.appendChild(card);
    });

    if (filtered.length > DISPLAY_LIMIT) {
        const more = document.createElement('p');
        more.style.gridColumn = "1/-1";
        more.style.textAlign = "center";
        more.style.padding = "20px";
        more.style.color = "#757575";
        more.textContent = `Mostrando ${DISPLAY_LIMIT} de ${filtered.length} produtos. Em breve mais opções!`;
        grid.appendChild(more);
    }
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    // Sticky Header effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to current
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            renderProducts(filter);
        });
    });
});
