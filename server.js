const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Dữ liệu sản phẩm với ảnh đẹp và đa dạng
const products = [
  {
    id: 1,
    title: "iPhone 16",
    description: "iPhone 16 is officially announced on September 2024 with 6.1-inch display, A18 chip, and improved camera system.",
    price: 999,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=400&fit=crop&q=80",
    category: "smartphone"
  },
  {
    id: 2,
    title: "OPPO F19",
    description: "OPPO F19 is officially announced on March 2021 with 6.43-inch display, Snapdragon 662 chip, and 48MP camera.",
    price: 299,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=400&fit=crop&q=80",
    category: "smartphone"
  },
  {
    id: 3,
    title: "Huawei P30",
    description: "Huawei's re-badged P30 Pro New Edition was officially unveiled yesterday in Germany and now the device has made its way to the UK.",
    price: 499,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&h=400&fit=crop&q=80",
    category: "smartphone"
  },
  {
    id: 4,
    title: "MacBook Pro",
    description: "MacBook Pro 2021 with mini-LED display may launch between September, November 2023.",
    price: 1999,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=400&fit=crop&q=80",
    category: "laptop"
  },
  {
    id: 5,
    title: "Samsung Galaxy Book",
    description: "Samsung Galaxy Book S (2020) Laptop With Intel Lakefield Chip, 8GB of RAM Launched",
    price: 1299,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop&q=80",
    category: "laptop"
  },
  {
    id: 6,
    title: "Microsoft Surface Laptop",
    description: "Style and speed. Stand out on HD video calls backed by Studio Mics. Capture ideas on the vibrant touchscreen.",
    price: 1599,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=400&fit=crop&q=80",
    category: "laptop"
  },
  {
    id: 7,
    title: "Infinix INBOOK",
    description: "Infinix Inbook X1 Ci3 10th 8GB 256GB 14 Win10 Grey – 1 Year Warranty",
    price: 799,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop&q=80",
    category: "laptop"
  },
  {
    id: 8,
    title: "HP Pavilion 15-DK1056WM",
    description: "HP Pavilion 15-DK1056WM Gaming Laptop 10th Gen Core i5, 8GB, 256GB SSD, GTX 1650 4GB, Windows 10",
    price: 1099,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop&q=80",
    category: "laptop"
  },
  {
    id: 9,
    title: "Samsung Galaxy S21",
    description: "Samsung Galaxy S21 5G with 6.2-inch display, Exynos 2100 chip, and 64MP camera",
    price: 899,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=400&fit=crop&q=80",
    category: "smartphone"
  },
  {
    id: 10,
    title: "Dell XPS 13",
    description: "Dell XPS 13 with 13.4-inch display, Intel Core i7, 16GB RAM, 512GB SSD",
    price: 1299,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop&q=80",
    category: "laptop"
  },
  {
    id: 11,
    title: "OnePlus 9 Pro",
    description: "OnePlus 9 Pro with 6.7-inch display, Snapdragon 888 chip, and 48MP camera system",
    price: 699,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=400&fit=crop&q=80",
    category: "smartphone"
  },
  {
    id: 12,
    title: "ASUS ROG Strix",
    description: "ASUS ROG Strix G15 with 15.6-inch display, AMD Ryzen 7, RTX 3060, 16GB RAM",
    price: 1499,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop&q=80",
    category: "laptop"
  }
];

// Routes
// GET /products - Lấy tất cả sản phẩm
app.get('/products', (req, res) => {
  const { _page, _per_page, title_like } = req.query;
  
  let filteredProducts = [...products];
  
  // Tìm kiếm theo title
  if (title_like) {
    filteredProducts = products.filter(product => 
      product.title.toLowerCase().includes(title_like.toLowerCase())
    );
  }
  
  // Phân trang
  if (_page && _per_page) {
    const page = parseInt(_page);
    const perPage = parseInt(_per_page);
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    res.json(paginatedProducts);
  } else {
    res.json(filteredProducts);
  }
});

// GET /products/:id - Lấy sản phẩm theo ID
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// GET / - Trang chủ API
app.get('/', (req, res) => {
  res.json({
    message: 'Products API Server',
    endpoints: {
      'GET /products': 'Lấy tất cả sản phẩm',
      'GET /products/:id': 'Lấy sản phẩm theo ID',
      'GET /products?_page=1&_per_page=8': 'Phân trang',
      'GET /products?title_like=iPhone': 'Tìm kiếm'
    }
  });
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`🚀 API Server đang chạy tại http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}`);
  console.log(`✅ Sẵn sàng phục vụ!`);
});
