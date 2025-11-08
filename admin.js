// Admin CRUD Operations

let editingProductId = null;

// Initialize products if empty
function initializeProducts() {
    const products = getProducts();
    if (products.length === 0) {
        const sampleProducts = [
            {
                id: 1,
                name: "108 Beads Rudraksha Mala",
                price: 999,
                description: "Authentic 108 beads Rudraksha mala with natural seeds. Perfect for meditation and spiritual practices.",
                image: "https://images.unsplash.com/photo-1606800057514-9a0c0b0c0c0c?w=400"
            },
            {
                id: 2,
                name: "5 Mukhi Rudraksha",
                price: 1499,
                description: "Premium 5 Mukhi Rudraksha bead. Known for its spiritual benefits and positive energy.",
                image: "https://images.unsplash.com/photo-1606800057514-9a0c0b0c0c0c?w=400"
            },
            {
                id: 3,
                name: "Tulsi Mala",
                price: 499,
                description: "Sacred Tulsi (Holy Basil) mala with 108 beads. Enhances spiritual growth and devotion.",
                image: "https://images.unsplash.com/photo-1606800057514-9a0c0b0c0c0c?w=400"
            }
        ];
        saveProducts(sampleProducts);
    }
}

// Product Management Functions
function getProducts() {
    const products = localStorage.getItem('products');
    return products ? JSON.parse(products) : [];
}

function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

function getNextProductId() {
    const products = getProducts();
    if (products.length === 0) return 1;
    return Math.max(...products.map(p => p.id)) + 1;
}

// CRUD Operations
function createProduct(productData) {
    const products = getProducts();
    const newProduct = {
        id: getNextProductId(),
        name: productData.name,
        price: parseFloat(productData.price),
        description: productData.description,
        image: productData.image
    };
    products.push(newProduct);
    saveProducts(products);
    return newProduct;
}

function updateProduct(productId, productData) {
    const products = getProducts();
    const index = products.findIndex(p => p.id === productId);
    if (index === -1) return null;
    
    products[index] = {
        ...products[index],
        name: productData.name,
        price: parseFloat(productData.price),
        description: productData.description,
        image: productData.image
    };
    saveProducts(products);
    return products[index];
}

function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return false;
    }
    
    const products = getProducts();
    const updatedProducts = products.filter(p => p.id !== productId);
    saveProducts(updatedProducts);
    return true;
}

// UI Functions
function loadProductsForAdmin() {
    const products = getProducts();
    const productsList = document.getElementById('productsList');
    
    if (products.length === 0) {
        productsList.innerHTML = `
            <div class="empty-products">
                <p>No products yet.</p>
                <p>Add your first product using the form above.</p>
            </div>
        `;
        return;
    }
    
    productsList.innerHTML = products.map(product => `
        <div class="admin-product-card">
            <img src="${product.image}" alt="${product.name}" class="admin-product-image"
                 onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <div class="admin-product-info">
                <div class="admin-product-name">${product.name}</div>
                <div class="admin-product-description">${product.description}</div>
                <div class="admin-product-price">₹${product.price.toFixed(2)}</div>
                <div class="admin-product-actions">
                    <button class="edit-btn" onclick="editProduct(${product.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteProductById(${product.id})">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

function editProduct(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    editingProductId = productId;
    
    // Fill form with product data
    document.getElementById('productId').value = product.id;
    document.getElementById('productImage').value = product.image;
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDescription').value = product.description;
    
    // Update image preview
    const imagePreview = document.getElementById('imagePreview');
    const dragDropContent = document.querySelector('.drag-drop-content');
    if (product.image) {
        if (product.image.startsWith('data:') || product.image.startsWith('http')) {
            imagePreview.src = product.image;
            imagePreview.style.display = 'block';
            if (dragDropContent) dragDropContent.style.display = 'none';
        } else {
            imagePreview.style.display = 'none';
            if (dragDropContent) dragDropContent.style.display = 'block';
        }
    }
    
    // Update form title and buttons
    document.getElementById('formTitle').textContent = 'Edit Product';
    document.getElementById('submitBtn').textContent = 'Update Product';
    document.getElementById('cancelBtn').style.display = 'block';
    
    // Scroll to form
    document.querySelector('.product-form-container').scrollIntoView({ behavior: 'smooth' });
}

function deleteProductById(productId) {
    if (deleteProduct(productId)) {
        loadProductsForAdmin();
        showNotification('Product deleted successfully!');
    }
}

function resetForm() {
    editingProductId = null;
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('formTitle').textContent = 'Add New Product';
    document.getElementById('submitBtn').textContent = 'Add Product';
    document.getElementById('cancelBtn').style.display = 'none';
    
    // Reset image preview
    const imagePreview = document.getElementById('imagePreview');
    const dragDropContent = document.querySelector('.drag-drop-content');
    if (imagePreview) {
        imagePreview.style.display = 'none';
        imagePreview.src = '';
    }
    if (dragDropContent) {
        dragDropContent.style.display = 'block';
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Image Upload Functions
function setupImageUpload() {
    const dragDropArea = document.getElementById('dragDropArea');
    const imageFileInput = document.getElementById('imageFileInput');
    const imagePreview = document.getElementById('imagePreview');
    const imageUrlInput = document.getElementById('productImage');
    const dragDropContent = dragDropArea.querySelector('.drag-drop-content');
    
    // Click to upload
    dragDropArea.addEventListener('click', () => {
        imageFileInput.click();
    });
    
    // File input change
    imageFileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            handleImageFile(file);
        }
    });
    
    // Drag and drop events
    dragDropArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        dragDropArea.classList.add('drag-over');
    });
    
    dragDropArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        dragDropArea.classList.remove('drag-over');
    });
    
    dragDropArea.addEventListener('drop', function(e) {
        e.preventDefault();
        dragDropArea.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleImageFile(file);
        } else {
            showNotification('Please drop an image file');
        }
    });
    
    function handleImageFile(file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            showNotification('Please select an image file');
            return;
        }
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            showNotification('Image size should be less than 5MB');
            return;
        }
        
        // Convert to base64 or data URL
        const reader = new FileReader();
        reader.onload = function(e) {
            const dataUrl = e.target.result;
            imagePreview.src = dataUrl;
            imagePreview.style.display = 'block';
            dragDropContent.style.display = 'none';
            
            // Set the data URL as the image URL
            imageUrlInput.value = dataUrl;
            
            showNotification('Image uploaded successfully!');
        };
        reader.readAsDataURL(file);
    }
    
    // Clear preview when URL is manually entered
    imageUrlInput.addEventListener('input', function() {
        if (this.value && !this.value.startsWith('data:')) {
            imagePreview.style.display = 'none';
            dragDropContent.style.display = 'block';
        }
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeProducts();
    loadProductsForAdmin();
    setupImageUpload();
    
    const productForm = document.getElementById('productForm');
    const cancelBtn = document.getElementById('cancelBtn');
    
    // Form submission
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            image: document.getElementById('productImage').value.trim(),
            name: document.getElementById('productName').value.trim(),
            price: document.getElementById('productPrice').value.trim(),
            description: document.getElementById('productDescription').value.trim()
        };
        
        // Validation
        if (!formData.image || !formData.name || !formData.price || !formData.description) {
            alert('Please fill in all fields.');
            return;
        }
        
        if (isNaN(formData.price) || parseFloat(formData.price) < 0) {
            alert('Please enter a valid price.');
            return;
        }
        
        // Create or update product
        if (editingProductId) {
            updateProduct(editingProductId, formData);
            showNotification('Product updated successfully!');
        } else {
            createProduct(formData);
            showNotification('Product added successfully!');
        }
        
        // Reset form and reload list
        resetForm();
        loadProductsForAdmin();
    });
    
    // Cancel button
    cancelBtn.addEventListener('click', resetForm);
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
`;
document.head.appendChild(style);

