document.addEventListener('DOMContentLoaded', () => {

   
    const allProducts = [
        { id: 1, name: "Wireless Headphones", category: "electronics", price: 149.99, rating: 4.5 },
        { id: 2, name: "Men's T-Shirt", category: "clothing", price: 25.99, rating: 4.2 },
        { id: 3, name: "JavaScript: The Good Parts", category: "books", price: 29.99, rating: 4.8 },
        { id: 4, name: "Smart Watch", category: "electronics", price: 299.99, rating: 4.7 },
        { id: 5, name: "Running Shoes", category: "clothing", price: 89.99, rating: 4.4 },
        { id: 6, name: "The Pragmatic Programmer", category: "books", price: 39.99, rating: 4.9 },
        { id: 7, name: "Bluetooth Speaker", category: "electronics", price: 79.99, rating: 4.3 },
        { id: 8, name: "Denim Jeans", category: "clothing", price: 59.99, rating: 4.1 },
        { id: 9, name: "Atomic Habits", category: "books", price: 19.99, rating: 4.9 },
        { id: 10, name: "Laptop", category: "electronics", price: 899.99, rating: 4.6 },
    ];

    
    const productGrid = document.getElementById('product-grid');
    const categoryFilter = document.getElementById('filter-category');
    const sortControl = document.getElementById('sort-by');

   
    let currentCategory = 'all';
    let currentSort = 'default';

    /**
    
     * @param {Array} products
     */
    function renderProducts(products) {
        
        productGrid.innerHTML = '';

        if (products.length === 0) {
            productGrid.innerHTML = '<p class="no-results">No products match your criteria.</p>';
            return;
        }
        
        
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            
            card.innerHTML = `
                <img src="https://via.placeholder.com/300x200?text=${product.name.replace(' ', '+')}" alt="${product.name}">
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-footer">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        <span class="product-rating">Rating: ${product.rating} ★</span>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    function applyFiltersAndSort() {
        let filteredProducts = [...allProducts];

        
        if (currentCategory !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === currentCategory);
        }

        
        let sortedProducts = [...filteredProducts]; 
        
        switch (currentSort) {
            case 'price-asc':
                sortedProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sortedProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating-desc':
                sortedProducts.sort((a, b) => b.rating - a.rating);
                break;
            case 'default':
            default:
                
                break;
        }

        
        renderProducts(sortedProducts);
    }

    categoryFilter.addEventListener('change', (e) => {
        currentCategory = e.target.value;
        applyFiltersAndSort();
    });

    
    sortControl.addEventListener('change', (e) => {
        currentSort = e.target.value;
        applyFiltersAndSort();
    });

    
    applyFiltersAndSort();

});