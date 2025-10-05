import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

// Dữ liệu sản phẩm tĩnh với ảnh thật (giống như trong List.tsx)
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

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      if (id) {
        const foundProduct = productsData.find(p => p.id === parseInt(id));
        setProduct(foundProduct || null);
      }
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="alert alert-danger">
        <h4>Sản phẩm không tồn tại</h4>
        <Link to="/" className="btn btn-primary">Quay lại danh sách</Link>
      </div>
    );
  }

  return (
    <div>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Danh sách sản phẩm</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {product.title}
          </li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-md-6">
          <img
            src={product.image}
            className="img-fluid rounded"
            alt={product.title}
            style={{ maxHeight: "500px", objectFit: "cover" }}
          />
        </div>
        <div className="col-md-6">
          <h1 className="display-4">{product.title}</h1>
          <p className="lead text-muted">Danh mục: {product.category}</p>
          <p className="fs-5">{product.description}</p>
          
          <div className="mt-4">
            <h3 className="text-primary">${product.price}</h3>
          </div>

          <div className="mt-4 d-flex gap-3">
            <button className="btn btn-primary btn-lg">
              <i className="bi bi-cart-plus"></i> Mua ngay
            </button>
            <button className="btn btn-outline-secondary btn-lg">
              <i className="bi bi-heart"></i> Yêu thích
            </button>
          </div>

          <div className="mt-4">
            <h5>Thông tin sản phẩm</h5>
            <ul className="list-unstyled">
              <li><strong>ID:</strong> {product.id}</li>
              <li><strong>Danh mục:</strong> {product.category}</li>
              <li><strong>Giá:</strong> ${product.price}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h3>Mô tả chi tiết</h3>
        <p className="lead">{product.description}</p>
      </div>

      <div className="mt-4">
        <Link to="/" className="btn btn-secondary">
          <i className="bi bi-arrow-left"></i> Quay lại danh sách
        </Link>
      </div>
    </div>
  );
}
