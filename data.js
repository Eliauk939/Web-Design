const products = [
    {
        id: 1,
        name: 'iPhone 15 Pro',
        price: 7999,
        originalPrice: 8999,
        category: '数码电子',
        sales: 12580,
        stock: 256,
        image: 'images/iPhone 15 Pro.webp',
        description: '搭载A17 Pro芯片，钛金属设计，专业级相机系统，支持USB-C接口，续航持久。'
    },
    {
        id: 2,
        name: 'MacBook Pro 14',
        price: 14999,
        originalPrice: 15999,
        category: '数码电子',
        sales: 5680,
        stock: 128,
        image: 'images/MacBook Pro 14.webp',
        description: 'M3 Pro芯片，14.2英寸Liquid Retina XDR显示屏，长达17小时续航，MagSafe 3充电。'
    },
    {
        id: 3,
        name: '索尼WH-1000XM5',
        price: 1999,
        originalPrice: 2499,
        category: '数码电子',
        sales: 8920,
        stock: 512,
        image: 'images/索尼WH-1000XM5.webp',
        description: '业界领先的降噪技术，30小时超长续航，轻量舒适设计，支持多点连接。'
    },
    {
        id: 4,
        name: '男士休闲西装',
        price: 399,
        originalPrice: 599,
        category: '服装服饰',
        sales: 23450,
        stock: 1024,
        image: 'images/男士休闲西装.webp',
        description: '精选优质面料，简约时尚设计，修身版型，适合商务休闲场合穿着。'
    },
    {
        id: 5,
        name: '女士连衣裙',
        price: 259,
        originalPrice: 399,
        category: '服装服饰',
        sales: 35680,
        stock: 2048,
        image: 'images/女士连衣裙.webp',
        description: '优雅气质款，收腰设计显身材，面料舒适透气，适合春夏季节穿着。'
    },
    {
        id: 6,
        name: '运动鞋',
        price: 299,
        originalPrice: 459,
        category: '服装服饰',
        sales: 42350,
        stock: 1536,
        image: 'images/运动鞋.webp',
        description: '轻量缓震科技，透气网面材质，防滑耐磨鞋底，适合日常运动休闲。'
    },
    {
        id: 7,
        name: '进口车厘子',
        price: 89,
        originalPrice: 129,
        category: '食品生鲜',
        sales: 67890,
        stock: 5000,
        image: 'images/进口车厘子.webp',
        description: '智利进口JJ级车厘子，果大饱满，甜度高，新鲜直达，营养丰富。'
    },
    {
        id: 8,
        name: '澳洲牛排',
        price: 129,
        originalPrice: 189,
        category: '食品生鲜',
        sales: 28960,
        stock: 2000,
        image: 'images/澳洲牛排.webp',
        description: '澳洲谷饲牛肉，纹理清晰，肉质鲜嫩，适合煎烤，家庭聚餐首选。'
    },
    {
        id: 9,
        name: 'SK-II神仙水',
        price: 1599,
        originalPrice: 1999,
        category: '美妆护肤',
        sales: 18760,
        stock: 768,
        image: 'images/SK-II神仙水.webp',
        description: '独家PITERA成分，深层滋润肌肤，改善肤质，令肌肤水润透亮。'
    },
    {
        id: 10,
        name: '迪奥口红',
        price: 329,
        originalPrice: 399,
        category: '美妆护肤',
        sales: 45230,
        stock: 3072,
        image: 'images/迪奥口红.webp',
        description: '经典显色配方，质地丝滑，持久不脱色，多种色号可选，打造完美妆容。'
    }
];

const categories = ['全部', '数码电子', '服装服饰', '食品生鲜', '美妆护肤'];

const slides = [
    { id: 1, image: 'https://picsum.photos/1200/350?random=1', title: '夏季特惠' },
    { id: 2, image: 'https://picsum.photos/1200/350?random=2', title: '新品上市' },
    { id: 3, image: 'https://picsum.photos/1200/350?random=3', title: '限时抢购' }
];

function getProducts() {
    const cached = localStorage.getItem('products');
    if (cached) {
        const cachedProducts = JSON.parse(cached);
        const hasDescription = cachedProducts.length > 0 && 'description' in cachedProducts[0];
        if (hasDescription) {
            return cachedProducts;
        }
    }
    localStorage.setItem('products', JSON.stringify(products));
    return products;
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product, quantity = 1) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    
    saveCart(cart);
}

function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
}

function updateCartQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart(cart);
        }
    }
}

function clearCart() {
    localStorage.removeItem('cart');
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function getCartCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function registerUser(user) {
    const users = getUsers();
    users.push(user);
    saveUsers(users);
}

function loginUser(username, password) {
    const users = getUsers();
    return users.find(user => 
        (user.username === username || user.phone === username) && user.password === password
    );
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function logoutUser() {
    localStorage.removeItem('currentUser');
}

function getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

function saveOrders(orders) {
    localStorage.setItem('orders', JSON.stringify(orders));
}

function createOrder(order) {
    const orders = getOrders();
    order.id = Date.now().toString();
    order.createdAt = new Date().toLocaleString();
    orders.push(order);
    saveOrders(orders);
    return order;
}

function getAddress() {
    return JSON.parse(localStorage.getItem('address')) || {
        name: '祝雨乐',
        phone: '13800138000',
        province: '江苏省',
        city: '南京市',
        district: '鼓楼区',
        detail: '南京大学'
    };
}

function saveAddress(address) {
    localStorage.setItem('address', JSON.stringify(address));
}