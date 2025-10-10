
import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: 220, minHeight: "100vh" }}
    >
      <h4 className="mb-4">Admin Panel</h4>
      <ul className="list-unstyled">
        <li className="mb-2">
          <Link to="/admin/list" className="text-white text-decoration-none">
            📦 Danh sách sản phẩm
          </Link>
        </li>
        <li className="mb-2">
          <Link to="/admin/add" className="text-white text-decoration-none">
            ➕ Thêm sản phẩm
          </Link>
        </li>
      </ul>
      <button onClick={handleLogout} className="btn btn-danger mt-3 w-100">
        Đăng xuất
      </button>
    </div>
  );
}

