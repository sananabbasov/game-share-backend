/* ========================================
   GAME MARKETPLACE PLATFORM - JAVASCRIPT
   DOM Manipulation Only - No Data Fetching
   ======================================== */

// ========================================
// MODAL MANAGEMENT
// ========================================

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
});

// ========================================
// PRODUCT FILTERING
// ========================================

function initFilters() {
  const filterChips = document.querySelectorAll('.filter-chip');
  const productCards = document.querySelectorAll('.product-card');

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      filterProducts();
    });
  });

  function filterProducts() {
    const activeFilters = {
      category: [],
      price: [],
      tag: [],
      discount: []
    };

    // Collect active filters
    document.querySelectorAll('.filter-chip.active').forEach(chip => {
      const filterType = chip.dataset.filterType;
      const filterValue = chip.dataset.filterValue;
      if (filterType && filterValue) {
        activeFilters[filterType].push(filterValue);
      }
    });

    // Apply filters
    productCards.forEach(card => {
      let show = true;

      // Category filter
      if (activeFilters.category.length > 0) {
        const cardCategory = card.dataset.category;
        if (!activeFilters.category.includes(cardCategory)) {
          show = false;
        }
      }

      // Price filter
      if (activeFilters.price.length > 0) {
        const cardPrice = card.dataset.priceType;
        if (!activeFilters.price.includes(cardPrice)) {
          show = false;
        }
      }

      // Tag filter
      if (activeFilters.tag.length > 0) {
        const cardTags = card.dataset.tags ? card.dataset.tags.split(',') : [];
        const hasTag = activeFilters.tag.some(tag => cardTags.includes(tag));
        if (!hasTag) {
          show = false;
        }
      }

      // Discount filter
      if (activeFilters.discount.length > 0) {
        const hasDiscount = card.dataset.discount && card.dataset.discount !== '0';
        if (!hasDiscount) {
          show = false;
        }
      }

      card.style.display = show ? 'block' : 'none';
    });
  }
}

// ========================================
// SORTING
// ========================================

function initSorting() {
  const sortSelect = document.getElementById('sort-select');
  if (!sortSelect) return;

  sortSelect.addEventListener('change', (e) => {
    const sortValue = e.target.value;
    const productGrid = document.querySelector('.product-grid');
    const products = Array.from(productGrid.querySelectorAll('.product-card'));

    products.sort((a, b) => {
      switch (sortValue) {
        case 'price-low':
          const priceA = parseFloat(a.dataset.price || 0);
          const priceB = parseFloat(b.dataset.price || 0);
          return priceA - priceB;
        case 'price-high':
          const priceA2 = parseFloat(a.dataset.price || 0);
          const priceB2 = parseFloat(b.dataset.price || 0);
          return priceB2 - priceA2;
        case 'rating':
          const ratingA = parseFloat(a.dataset.rating || 0);
          const ratingB = parseFloat(b.dataset.rating || 0);
          return ratingB - ratingA;
        case 'newest':
          return 0; // Keep original order for newest
        default:
          return 0;
      }
    });

    products.forEach(product => product.remove());
    products.forEach(product => productGrid.appendChild(product));
  });
}

// ========================================
// CAROUSEL
// ========================================

function initCarousel() {
  const carousels = document.querySelectorAll('.carousel');

  carousels.forEach(carousel => {
    const container = carousel.querySelector('.carousel-container');
    const slides = container.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dots = carousel.querySelectorAll('.carousel-dot');

    if (!slides.length) return;

    let currentSlide = 0;

    function updateCarousel() {
      container.style.transform = `translateX(-${currentSlide * 100}%)`;
      
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarousel();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateCarousel();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentSlide = index;
        updateCarousel();
      });
    });

    // Auto-play (optional)
    // setInterval(() => {
    //   currentSlide = (currentSlide + 1) % slides.length;
    //   updateCarousel();
    // }, 5000);
  });
}

// ========================================
// CART & WISHLIST COUNTERS
// ========================================

function updateCartCounter() {
  const cartItems = document.querySelectorAll('.cart-item').length;
  const counters = document.querySelectorAll('.cart-counter');
  counters.forEach(counter => {
    counter.textContent = cartItems;
    counter.style.display = cartItems > 0 ? 'block' : 'none';
  });
}

function updateWishlistCounter() {
  const wishlistItems = document.querySelectorAll('.wishlist-item').length;
  const counters = document.querySelectorAll('.wishlist-counter');
  counters.forEach(counter => {
    counter.textContent = wishlistItems;
    counter.style.display = wishlistItems > 0 ? 'block' : 'none';
  });
}

function addToCart(productId) {
  // UI only - would connect to backend
  console.log('Add to cart:', productId);
  // Show notification
  showNotification('Game added to cart!');
  updateCartCounter();
}

function addToWishlist(productId) {
  // UI only - would connect to backend
  console.log('Add to wishlist:', productId);
  showNotification('Game added to wishlist!');
  updateWishlistCounter();
}

function removeFromCart(itemId) {
  const item = document.querySelector(`[data-item-id="${itemId}"]`);
  if (item) {
    item.remove();
    updateCartCounter();
    showNotification('Item removed from cart');
  }
}

function removeFromWishlist(itemId) {
  const item = document.querySelector(`[data-item-id="${itemId}"]`);
  if (item) {
    item.remove();
    updateWishlistCounter();
    showNotification('Item removed from wishlist');
  }
}

// ========================================
// NOTIFICATIONS
// ========================================

function showNotification(message, type = 'success') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 2rem;
    right: 2rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: var(--shadow-lg);
    z-index: 3000;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function initNotificationDropdown() {
  const notificationBtn = document.querySelector('.notification-button');
  const notificationPanel = document.querySelector('.notification-panel');

  if (notificationBtn && notificationPanel) {
    notificationBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notificationPanel.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!notificationBtn.contains(e.target) && !notificationPanel.contains(e.target)) {
        notificationPanel.classList.remove('active');
      }
    });
  }
}

// ========================================
// LIVE SUPPORT
// ========================================

function initSupportWidget() {
  const supportButton = document.querySelector('.support-button');
  const supportPanel = document.querySelector('.support-panel');
  const supportClose = document.querySelector('.support-close');

  if (supportButton && supportPanel) {
    supportButton.addEventListener('click', () => {
      supportPanel.classList.toggle('active');
    });
  }

  if (supportClose) {
    supportClose.addEventListener('click', () => {
      supportPanel.classList.remove('active');
    });
  }
}

// ========================================
// ACCOUNT TYPE SELECTOR
// ========================================

function initAccountTypeSelector() {
  const accountTypeSelect = document.getElementById('account-type');
  const publisherFields = document.getElementById('publisher-fields');

  if (accountTypeSelect && publisherFields) {
    accountTypeSelect.addEventListener('change', (e) => {
      if (e.target.value === 'publisher') {
        publisherFields.style.display = 'block';
      } else {
        publisherFields.style.display = 'none';
      }
    });
  }
}

// ========================================
// TAB SWITCHING
// ========================================

function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.dataset.tab;

      // Update buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Update panels
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.dataset.tab === targetTab) {
          panel.classList.add('active');
        }
      });
    });
  });
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  initSorting();
  initCarousel();
  initNotificationDropdown();
  initSupportWidget();
  initAccountTypeSelector();
  initTabs();
  updateCartCounter();
  updateWishlistCounter();

  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

// ========================================
// SEARCH FUNCTIONALITY
// ========================================

function performSearch() {
  const searchInput = document.getElementById('header-search') || document.getElementById('store-search');
  if (!searchInput) return;
  
  const searchTerm = searchInput.value.toLowerCase().trim();
  
  if (searchTerm === '') {
    showNotification('Please enter a search term', 'error');
    return;
  }

  // If on store page, filter products
  if (window.location.pathname.includes('store.html')) {
    filterBySearch(searchTerm);
  } else {
    // Redirect to store with search parameter
    window.location.href = `store.html?search=${encodeURIComponent(searchTerm)}`;
  }
}

function handleSearchKeyPress(event) {
  if (event.key === 'Enter') {
    performSearch();
  }
}

function filterBySearch(searchTerm) {
  const productCards = document.querySelectorAll('.product-card');
  let foundCount = 0;

  productCards.forEach(card => {
    const gameName = (card.dataset.gameName || '').toLowerCase();
    const title = (card.querySelector('.product-title')?.textContent || '').toLowerCase();
    const tags = (card.dataset.tags || '').toLowerCase();
    const category = (card.dataset.category || '').toLowerCase();

    const matches = 
      gameName.includes(searchTerm) ||
      title.includes(searchTerm) ||
      tags.includes(searchTerm) ||
      category.includes(searchTerm);

    if (matches) {
      card.style.display = 'block';
      foundCount++;
    } else {
      card.style.display = 'none';
    }
  });

  if (foundCount === 0) {
    showNotification('No games found matching your search', 'error');
  } else {
    showNotification(`Found ${foundCount} game(s)`, 'success');
  }
}

// Initialize search on page load if URL has search parameter
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const searchParam = urlParams.get('search');
  
  if (searchParam) {
    const searchInput = document.getElementById('store-search');
    if (searchInput) {
      searchInput.value = searchParam;
      filterBySearch(searchParam);
    }
  }
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Format price
function formatPrice(price) {
  if (price === 0 || price === '0') return 'Free';
  return `$${parseFloat(price).toFixed(2)}`;
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

// ========================================
// REVIEW SYSTEM
// ========================================

let currentRating = 0;

function setRating(rating) {
  currentRating = rating;
  document.getElementById('rating-value').value = rating;
  
  const stars = document.querySelectorAll('.rating-star');
  stars.forEach((star, index) => {
    if (index < rating) {
      star.style.opacity = '1';
      star.style.transform = 'scale(1.1)';
            } else {
      star.style.opacity = '0.3';
      star.style.transform = 'scale(1)';
            }
        });
    }

function addReview() {
  const rating = document.getElementById('rating-value').value;
  const title = document.getElementById('review-title').value;
  const comment = document.getElementById('review-comment').value;
  const recommend = document.getElementById('recommend').checked;

  if (!rating || rating === '0') {
    showNotification('Please select a rating', 'error');
    return;
  }

  // Create new review element
  const reviewsContainer = document.getElementById('reviews-container');
  const newReview = document.createElement('div');
  newReview.className = 'card review-item';
  newReview.style.marginBottom = '1.5rem';
  newReview.style.animation = 'slideIn 0.3s ease';
  
  const stars = '⭐'.repeat(parseInt(rating));
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  
  newReview.innerHTML = `
    <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
      <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; flex-shrink: 0;">
        👤
      </div>
      <div style="flex: 1;">
        <div class="flex-between" style="margin-bottom: 0.5rem;">
          <div>
            <strong>You</strong>
            <span class="text-muted" style="font-size: 0.85rem; margin-left: 0.5rem;">Verified Purchase</span>
            ${recommend ? '<span class="badge" style="background: var(--accent-green); margin-left: 0.5rem;">Recommended</span>' : ''}
          </div>
          <span class="text-muted" style="font-size: 0.85rem;">Just now</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
          <div class="product-rating">${stars}</div>
          <span style="font-size: 0.9rem; color: var(--text-secondary);">${rating}.0</span>
        </div>
        <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">${title}</h4>
        <p style="color: var(--text-secondary); line-height: 1.6; margin-bottom: 1rem;">
          ${comment}
        </p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <button class="btn btn-sm btn-secondary" onclick="likeReview('new')">
            👍 Helpful (0)
          </button>
          <button class="btn btn-sm btn-secondary" onclick="reportReview('new')">
            Report
          </button>
        </div>
      </div>
    </div>
  `;
  
  reviewsContainer.insertBefore(newReview, reviewsContainer.firstChild);
  
  // Reset form
  document.getElementById('review-form').reset();
  currentRating = 0;
  document.getElementById('rating-value').value = '0';
  document.querySelectorAll('.rating-star').forEach(star => {
    star.style.opacity = '0.3';
    star.style.transform = 'scale(1)';
  });
  
  showNotification('Review submitted successfully!', 'success');
}

function likeReview(reviewId) {
  // UI only - would connect to backend
  console.log('Like review:', reviewId);
  showNotification('Thanks for your feedback!', 'success');
}

function reportReview(reviewId) {
  // UI only - would connect to backend
  if (confirm('Are you sure you want to report this review?')) {
    console.log('Report review:', reviewId);
    showNotification('Review reported. Thank you for helping us maintain quality.', 'success');
  }
}

function loadMoreReviews() {
  // UI only - would connect to backend
  showNotification('Loading more reviews...', 'success');
  // In real implementation, this would fetch more reviews from backend
}

// Initialize rating stars on page load
document.addEventListener('DOMContentLoaded', () => {
  const stars = document.querySelectorAll('.rating-star');
  if (stars.length > 0) {
    stars.forEach(star => {
      star.style.opacity = '0.3';
      star.style.cursor = 'pointer';
      star.style.transition = 'all 0.2s ease';
      star.style.background = 'none';
      star.style.border = 'none';
      star.style.fontSize = '1.5rem';
    });
  }

  // Review sorting
  const sortSelect = document.getElementById('sort-reviews');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      const sortValue = e.target.value;
      const reviews = Array.from(document.querySelectorAll('.review-item'));
      
      // Simple client-side sorting (in real app, this would be done on backend)
      reviews.sort((a, b) => {
        // This is a placeholder - real sorting would need data attributes
        return 0;
      });
      
      const container = document.getElementById('reviews-container');
      reviews.forEach(review => {
        container.appendChild(review);
      });
        });
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }

  .tab-button {
    padding: 0.75rem 1.5rem;
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .tab-button.active {
    color: var(--accent-blue);
    border-bottom-color: var(--accent-blue);
  }

  .tab-panel {
    display: none;
  }

  .tab-panel.active {
    display: block;
  }

  .rating-star {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.5rem;
    transition: all 0.2s ease;
    padding: 0.25rem;
  }

  .rating-star:hover {
    transform: scale(1.2);
  }

  .review-item {
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);
