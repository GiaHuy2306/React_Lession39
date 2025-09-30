import { useState, useEffect } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<string>("");

  // State lưu lỗi
  const [errors, setErrors] = useState<{
    name?: string;
    price?: string;
    image?: string;
  }>({});

  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      setProducts(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const newErrors: { name?: string; price?: string; image?: string } = {};
    if (!name.trim()) {
      newErrors.name = "Tên sản phẩm không được để trống";
    }
    if (!price || Number(price) <= 0) {
      newErrors.price = "Giá phải lớn hơn 0";
    }
    if (!image) {
      newErrors.image = "Vui lòng chọn ảnh sản phẩm";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddProduct = () => {
    if (!validate()) return;

    const newProduct: Product = {
      id: Date.now(),
      name: name.trim(),
      price: Number(price),
      description,
      image,
    };

    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
    setDescription("");
    setImage("");
    setErrors({});
  };

  const handleDelete = (id: number) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>Quản lý sản phẩm</h2>

      <div
        style={{
          padding: 20,
          border: "1px solid #ddd",
          borderRadius: 8,
          marginBottom: 30,
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <label>Tên sản phẩm *</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ display: "block", width: "100%", padding: 8, marginBottom: 5 }}
        />
        {errors.name && <div style={{ color: "red", fontSize: 13 }}>{errors.name}</div>}

        <label>Giá *</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : "")}
          style={{ display: "block", width: "100%", padding: 8, marginBottom: 5 }}
        />
        {errors.price && <div style={{ color: "red", fontSize: 13 }}>{errors.price}</div>}

        <label>Mô tả</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: "block", width: "100%", padding: 8, marginBottom: 10 }}
        />

        <label>Ảnh sản phẩm *</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {image && (
          <img src={image} alt="preview" width={120} style={{ marginTop: 10, borderRadius: 8 }} />
        )}
        {errors.image && <div style={{ color: "red", fontSize: 13 }}>{errors.image}</div>}

        <button
          onClick={handleAddProduct}
          style={{
            marginTop: 15,
            padding: "10px 20px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          Thêm sản phẩm
        </button>
      </div>

      <div className="list">
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: 15,
              marginBottom: 15,
              borderRadius: 8,
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              gap: 15,
            }}
          >
            <img src={p.image} alt={p.name} width={100} style={{ borderRadius: 8 }} />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: 0 }}>
                {p.name} - {p.price.toLocaleString()} đ
              </h3>
              <p style={{ margin: "5px 0" }}>{p.description}</p>
              <button
                onClick={() => handleDelete(p.id)}
                style={{
                  color: "red",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  fontSize: 14,
                }}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductManager;
