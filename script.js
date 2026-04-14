const newsGrid = document.getElementById('newsGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');

const articles = [
  {
    title: 'El Real Madrid gana en la prórroga y sigue líder',
    category: 'Fútbol',
    summary: 'Victoria emocionante en el Santiago Bernabéu después de un gol decisivo en el tiempo extra.',
    date: '14 abril 2026',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'NBA: los Lakers se imponen en el quinto partido',
    category: 'Baloncesto',
    summary: 'LeBron domina el tercer cuarto y da a los Lakers una ventaja clave en la serie.',
    date: '13 abril 2026',
    image: 'https://images.unsplash.com/photo-1517649763962-0c62306601a8?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Djokovic avanza a semifinales en Roma',
    category: 'Tenis',
    summary: 'El serbio confirma su gran estado de forma con una victoria rápida sobre su rival.',
    date: '12 abril 2026',
    image: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Barcelona ficha a joven promesa de 18 años',
    category: 'Fútbol',
    summary: 'El nuevo delantero promete velocidad y técnica para la próxima temporada.',
    date: '11 abril 2026',
    image: 'https://images.unsplash.com/photo-1505842465776-3d26ef65b1a4?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'La selección española triunfa en el partido de clasificación',
    category: 'Baloncesto',
    summary: 'Una defensa sólida y un gran trabajo de equipo sellaron la victoria en casa.',
    date: '10 abril 2026',
    image: 'https://images.unsplash.com/photo-1514299256191-9d93ff1a02a9?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Medvedev alcanza la final del torneo',
    category: 'Tenis',
    summary: 'Un partido equilibrado que se decidió con dos tie-breaks intensos.',
    date: '09 abril 2026',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=900&q=80'
  }
];

function createCard(article) {
  const card = document.createElement('article');
  card.className = 'news-card';
  card.innerHTML = `
    <img src="${article.image}" alt="${article.title}" />
    <div class="news-card-content">
      <span class="tag">${article.category}</span>
      <h3>${article.title}</h3>
      <p>${article.summary}</p>
      <div class="news-card-footer">
        <span>${article.date}</span>
        <span>${article.category}</span>
      </div>
    </div>
  `;
  return card;
}

function renderNews(items) {
  newsGrid.innerHTML = '';
  if (items.length === 0) {
    newsGrid.innerHTML = '<p class="empty-state">No se encontraron noticias con esos criterios.</p>';
    return;
  }
  items.forEach(article => newsGrid.appendChild(createCard(article)));
}

function filterNews(category, query) {
  return articles.filter(article => {
    const matchesCategory = category === 'Todas' || article.category === category;
    const matchesQuery = query === '' ||
      article.title.toLowerCase().includes(query) ||
      article.summary.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
}

function updateActiveButton(clickedButton) {
  filterButtons.forEach(btn => btn.classList.remove('active'));
  clickedButton.classList.add('active');
}

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
  renderNews(filterNews(activeCategory, query));
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    updateActiveButton(button);
    const category = button.dataset.category;
    const query = searchInput.value.trim().toLowerCase();
    renderNews(filterNews(category, query));
  });
});

renderNews(articles);
