document.addEventListener('DOMContentLoaded', () => {
  const carouselSection = document.querySelector('.carousel-updates');
  if (!carouselSection) return;

  const track = carouselSection.querySelector('.carousel-track');
  let cards = Array.from(track.children);
  const leftArrow = carouselSection.querySelector('.left-arrow');
  const rightArrow = carouselSection.querySelector('.right-arrow');
  const paginationContainer = carouselSection.querySelector('.carousel-pagination');

  let cardsPerPage;
  let autoSlideInterval;
  let currentIndex = 0;

  // Clone first and last few cards for smooth infinite loop
  const cloneForLoop = () => {
    const clonesBefore = cards.slice(-4).map(card => card.cloneNode(true));
    const clonesAfter = cards.slice(0, 4).map(card => card.cloneNode(true));

    clonesBefore.forEach(clone => track.insertBefore(clone, track.firstChild));
    clonesAfter.forEach(clone => track.appendChild(clone));

    cards = Array.from(track.children);
  };

  const getCardsPerPage = () => {
    const width = window.innerWidth;
    if (width >= 1024) return 4;
    if (width >= 768) return 2;
    return 1;
  };

  const updateCarousel = (animate = true) => {
    const firstCard = cards[0];
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const cardMargin = parseFloat(getComputedStyle(firstCard).marginRight);
    const slideDistance = (cardWidth + cardMargin * 2) * currentIndex;

    if (!animate) {
      track.style.transition = 'none';
    } else {
      track.style.transition = 'transform 0.5s ease-in-out';
    }
    track.style.transform = `translateX(-${slideDistance}px)`;
  };

  const moveToNext = () => {
    currentIndex++;
    updateCarousel();

    // Reset when reaching cloned slides
    if (currentIndex >= cards.length - cardsPerPage) {
      setTimeout(() => {
        track.style.transition = 'none';
        currentIndex = cardsPerPage; // jump back after clones
        updateCarousel(false);
      }, 500);
    }
  };

  const moveToPrev = () => {
    currentIndex--;
    updateCarousel();

    if (currentIndex < cardsPerPage) {
      setTimeout(() => {
        track.style.transition = 'none';
        currentIndex = cards.length - cardsPerPage * 2;
        updateCarousel(false);
      }, 500);
    }
  };

  const startAutoSlide = () => {
    autoSlideInterval = setInterval(moveToNext, 4000);
  };

  const initCarousel = () => {
    cardsPerPage = getCardsPerPage();
    track.innerHTML = track.innerHTML; // reset inner content
    cards = Array.from(track.children);
    cloneForLoop();
    currentIndex = cardsPerPage;
    updateCarousel(false);
  };

  leftArrow.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    moveToPrev();
    startAutoSlide();
  });

  rightArrow.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    moveToNext();
    startAutoSlide();
  });

  window.addEventListener('resize', () => {
    clearInterval(autoSlideInterval);
    initCarousel();
    startAutoSlide();
  });

  initCarousel();
  startAutoSlide();






  
});


// ye code hamari trailer and spotlight ko user choise pr iframe ko update krta he 
  function playTrailer(url) {
  document.getElementById("mainPlayer").src = url;
}
window.playTrailer = playTrailer;  



// 


// ye yaha se hamaray artist page ki filtering ka ka kam start he 

  document.addEventListener('DOMContentLoaded', function() {
  // Get DOM elements
  const searchInput = document.getElementById('searchInput');
  const genreFilter = document.getElementById('genreFilter');
  const countryFilter = document.getElementById('countryFilter');
  const artistsContainer = document.getElementById('artistsContainer');
  const noResults = document.getElementById('noResults');
  const resultsCount = document.getElementById('resultsCount');
  const activeFilters = document.getElementById('activeFilters');
  const resetFiltersBtn = document.getElementById('resetFilters');
  
  // Get all artist cards
  const artistCards = Array.from(artistsContainer.getElementsByClassName('col-md-4'));
  
  // Function to filter artists
  function filterArtists() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;
    const selectedCountry = countryFilter.value;
    
    let visibleCount = 0;
    
    // Filter artist cards
    artistCards.forEach(card => {
      const name = card.querySelector('.card-title').textContent.toLowerCase();
      const bio = card.querySelector('.card-text').textContent.toLowerCase();
      const cardGenre = card.getAttribute('data-genre');
      const cardCountry = card.getAttribute('data-country');
      
      const matchesSearch = searchTerm === '' || 
                           name.includes(searchTerm) || 
                           bio.includes(searchTerm);
      
      const matchesGenre = selectedGenre === '' || cardGenre === selectedGenre;
      const matchesCountry = selectedCountry === '' || cardCountry === selectedCountry;
      
      if (matchesSearch && matchesGenre && matchesCountry) {
        card.style.display = 'block';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });
    
    // Update results count
    updateResultsCount(visibleCount);
    
    // Show/hide no results message
    if (visibleCount === 0) {
      noResults.classList.remove('d-none');
    } else {
      noResults.classList.add('d-none');
    }
    
    // Update active filters display
    updateActiveFilters(selectedGenre, selectedCountry, searchTerm);
  }
  
  // Function to update results count
  function updateResultsCount(count) {
    if (count === artistCards.length) {
      resultsCount.textContent = 'Showing all artists';
    } else {
      resultsCount.textContent = `Showing ${count} of ${artistCards.length} artists`;
    }
  }
  
  // Function to update active filters display
  function updateActiveFilters(genre, country, search) {
    const activeFiltersContainer = activeFilters.querySelector('.d-flex');
    activeFiltersContainer.innerHTML = '<span class="text-muted small">Active filters:</span>';
    
    let hasActiveFilters = false;
    
    // Add genre filter tag if selected
    if (genre) {
      const genreTag = createFilterTag('Genre: ' + getFilterDisplayName(genre), 'genre');
      activeFiltersContainer.appendChild(genreTag);
      hasActiveFilters = true;
    }
    
    // Add country filter tag if selected
    if (country) {
      const countryTag = createFilterTag('Country: ' + getFilterDisplayName(country), 'country');
      activeFiltersContainer.appendChild(countryTag);
      hasActiveFilters = true;
    }
    
    // Add search filter tag if entered
    if (search) {
      const searchTag = createFilterTag('Search: ' + search, 'search');
      activeFiltersContainer.appendChild(searchTag);
      hasActiveFilters = true;
    }
    
    // Show/hide active filters container
    if (hasActiveFilters) {
      activeFilters.classList.remove('d-none');
    } else {
      activeFilters.classList.add('d-none');
    }
  }
  
  // Function to create a filter tag
  function createFilterTag(text, type) {
    const tag = document.createElement('div');
    tag.className = 'active-filter-tag';
    tag.innerHTML = `
      ${text}
      <button type="button" data-filter-type="${type}">
        <i class="bi bi-x"></i>
      </button>
    `;
    
    // Add event listener to remove filter
    tag.querySelector('button').addEventListener('click', function() {
      if (type === 'genre') {
        genreFilter.value = '';
      } else if (type === 'country') {
        countryFilter.value = '';
      } else if (type === 'search') {
        searchInput.value = '';
      }
      filterArtists();
    });
    
    return tag;
  }
  
  // Function to get display name for filter values
  function getFilterDisplayName(value) {
    const displayNames = {
      'pop': 'Pop',
      'rock': 'Rock',
      'qawwali': 'Qawwali/Sufi',
      'classical': 'Classical',
      'folk': 'Folk',
      'playback': 'Playback',
      'pakistan': 'Pakistan',
      'india': 'India',
      'usa': 'USA',
      'uk': 'UK'
    };
    
    return displayNames[value] || value;
  }
  
  // Function to reset all filters
  function resetAllFilters() {
    searchInput.value = '';
    genreFilter.value = '';
    countryFilter.value = '';
    filterArtists();
  }
  
  // Add event listeners
  searchInput.addEventListener('input', filterArtists);
  genreFilter.addEventListener('change', filterArtists);
  countryFilter.addEventListener('change', filterArtists);
  resetFiltersBtn.addEventListener('click', resetAllFilters);
  
  // Initialize
  filterArtists();
});



document.addEventListener('DOMContentLoaded', function() {
  // Get elements
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.querySelector('.search-clear');
  const clearAllBtn = document.getElementById('clearAllFilters');
  
  // Clear search input
  searchClear.addEventListener('click', function() {
    searchInput.value = '';
    searchInput.focus();
    searchClear.style.opacity = '0';
    // Trigger filter update
    const event = new Event('input', { bubbles: true });
    searchInput.dispatchEvent(event);
  });
  
  // Show/hide clear button based on search input
  searchInput.addEventListener('input', function() {
    searchClear.style.opacity = this.value ? '1' : '0';
  });
  
  // Clear all filters
  clearAllBtn.addEventListener('click', function() {
    searchInput.value = '';
    document.getElementById('genreFilter').value = '';
    document.getElementById('countryFilter').value = '';
    searchClear.style.opacity = '0';
    
    // Trigger filter update
    const event = new Event('change', { bubbles: true });
    document.getElementById('genreFilter').dispatchEvent(event);
  });
});






// ye about ky page me first me jo progress bar animate ho raha he uski js he 
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".progress-fill").forEach(function (bar) {
      let percentage = bar.getAttribute("data-percentage");
      bar.style.width = percentage + "%";
      bar.querySelector(".progress-text").textContent = percentage + "%";
    });
  });


// ye yaha se contact form ki js he send mail pr sweet alert dkehana 

  const form = document.getElementById("contact-form");

  form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value
    };

    try {
      const response = await fetch("https://formspree.io/f/mldpndde", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Thank you!',
          text: 'Your message has been sent successfully.'
        });
        form.reset();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops!',
          text: 'Something went wrong. Please try again.'
        });
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Network Error',
        text: 'Please check your connection and try again.'
      });
    }
  });





