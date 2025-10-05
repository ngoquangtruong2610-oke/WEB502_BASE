import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

// Dữ liệu sản phẩm tĩnh với ảnh thật
const productsData: Product[] = [
  {
    id: 1,
    title: "iPhone 16",
    description: "iPhone 16 is officially announced on September 2024 with 6.1-inch display, A18 chip, and improved camera system.",
    price: 999,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
    category: "smartphone"
  },
  {
    id: 2,
    title: "OPPO F19",
    description: "OPPO F19 is officially announced on March 2021 with 6.43-inch display, Snapdragon 662 chip, and 48MP camera.",
    price: 299,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    category: "smartphone"
  },
  {
    id: 3,
    title: "Huawei P30",
    description: "Huawei's re-badged P30 Pro New Edition was officially unveiled yesterday in Germany and now the device has made its way to the UK.",
    price: 499,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop",
    category: "smartphone"
  },
  {
    id: 4,
    title: "MacBook Pro",
    description: "MacBook Pro 2021 with mini-LED display may launch between September, November 2023.",
    price: 1999,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
    category: "laptop"
  },
  {
    id: 5,
    title: "Samsung Galaxy Book",
    description: "Samsung Galaxy Book S (2020) Laptop With Intel Lakefield Chip, 8GB of RAM Launched",
    price: 1299,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    category: "laptop"
  },
  {
    id: 6,
    title: "Microsoft Surface Laptop",
    description: "Style and speed. Stand out on HD video calls backed by Studio Mics. Capture ideas on the vibrant touchscreen.",
    price: 1599,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
    category: "laptop"
  },
  {
    id: 7,
    title: "Infinix INBOOK",
    description: "Infinix Inbook X1 Ci3 10th 8GB 256GB 14 Win10 Grey – 1 Year Warranty",
    price: 799,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    category: "laptop"
  },
  {
    id: 8,
    title: "HP Pavilion 15-DK1056WM",
    description: "HP Pavilion 15-DK1056WM Gaming Laptop 10th Gen Core i5, 8GB, 256GB SSD, GTX 1650 4GB, Windows 10",
    price: 1099,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    category: "laptop"
  },
  {
    id: 9,
    title: "Samsung Galaxy S21",
    description: "Samsung Galaxy S21 5G with 6.2-inch display, Exynos 2100 chip, and 64MP camera",
    price: 899,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    category: "smartphone"
  },
  {
    id: 10,
    title: "Dell XPS 13",
    description: "Dell XPS 13 with 13.4-inch display, Intel Core i7, 16GB RAM, 512GB SSD",
    price: 1299,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    category: "laptop"
  },
  {
    id: 11,
    title: "OnePlus 9 Pro",
    description: "OnePlus 9 Pro with 6.7-inch display, Snapdragon 888 chip, and 48MP camera system",
    price: 699,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    category: "smartphone"
  },
  {
    id: 12,
    title: "ASUS ROG Strix",
    description: "ASUS ROG Strix G15 with 15.6-inch display, AMD Ryzen 7, RTX 3060, 16GB RAM",
    price: 1499,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    category: "laptop"
  }
];

export default function List() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      let filteredProducts = productsData;
      
      if (searchTerm) {
        filteredProducts = productsData.filter(product => 
          product.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      
      const startIndex = (currentPage - 1) * productsPerPage;
      const endIndex = startIndex + productsPerPage;
      const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
      
      setProducts(paginatedProducts);
      setTotalPages(Math.ceil(filteredProducts.length / productsPerPage));
      setLoading(false);
    }, 500);
  }, [currentPage, searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Danh sách sản phẩm</h2>
        <form className="d-flex" onSubmit={handleSearch}>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn btn-outline-success" type="submit">
            Search
          </button>
        </form>
      </div>

      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="card h-100">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text flex-grow-1">{product.description}</p>
                <p className="card-text">
                  <strong>Giá: ${product.price}</strong>
                </p>
                <div className="d-flex gap-2 mt-auto">
                  <Link 
                    to={`/product/${product.id}`} 
                    className="btn btn-primary flex-fill"
                  >
                    Xem chi tiết
                  </Link>
                  <button className="btn btn-outline-secondary">Add cart</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {!searchTerm && totalPages > 1 && (
        <nav aria-label="Page navigation">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>
            </li>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                <button 
                  className="page-link" 
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              </li>
            ))}
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}