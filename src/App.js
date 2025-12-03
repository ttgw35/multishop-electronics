import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Campos del formulario Crear
  const [newProduct, setNewProduct] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
    categoria: "",
    url_imagen: "",
  });

  // Campos del formulario Editar
  const [editProduct, setEditProduct] = useState(null);

  // Cargar carrito desde localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Cargar productos
  const loadProducts = () => {
    fetch("http://localhost:4000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error cargando productos:", error));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Añadir al carrito
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // Eliminar del carrito
  const removeFromCart = (index) => {
    setCart((prev) => {
      const newCart = [...prev];
      newCart.splice(index, 1);
      return newCart;
    });
  };

  const total = cart.reduce((acc, item) => acc + item.precio, 0);

  // Crear producto
  const createProduct = async (e) => {
    e.preventDefault();

    // Validación frontend
    if (
      !newProduct.nombre ||
      !newProduct.precio ||
      !newProduct.descripcion ||
      !newProduct.url_imagen
    ) {
      alert("Todos los campos son obligatorios");
      return;
    }

    try {
      await fetch("http://localhost:4000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      alert("Producto creado correctamente");
      setNewProduct({
        nombre: "",
        precio: "",
        descripcion: "",
        categoria: "",
        url_imagen: "",
      });
      loadProducts();
    } catch (err) {
      alert("Error al crear producto");
    }
  };

  // Iniciar edición
  const startEdit = (product) => {
    setEditProduct({ ...product });
  };

  // Guardar cambios de edición
  const updateProduct = async (e) => {
    e.preventDefault();

    if (
      !editProduct.nombre ||
      !editProduct.precio ||
      !editProduct.descripcion ||
      !editProduct.url_imagen
    ) {
      alert("Todos los campos son obligatorios");
      return;
    }

    try {
      await fetch(`http://localhost:4000/products/${editProduct._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editProduct),
      });

      alert("Producto actualizado");
      setEditProduct(null);
      loadProducts();
    } catch (err) {
      alert("Error al actualizar producto");
    }
  };

  // Eliminar producto
  const deleteProduct = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;

    try {
      await fetch(`http://localhost:4000/products/${id}`, {
        method: "DELETE",
      });

      alert("Producto eliminado");
      loadProducts();
    } catch (err) {
      alert("Error al eliminar producto");
    }
  };

  return (
    <div>

      {/* CARRITO ARRIBA A LA DERECHA */}
      <div className="cart">
        🛒 Carrito ({cart.length})
        {cart.length > 0 && (
          <div className="cart-dropdown">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="item-info">
                  <span>{item.nombre}</span>
                  <span>{item.precio.toLocaleString("es-CO")} COP</span>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(index)}>
                  &times;
                </button>
              </div>
            ))}
            <div className="cart-total">
              Total: {total.toLocaleString("es-CO")} COP
            </div>
          </div>
        )}
      </div>

      {/* FORMULARIO CREAR PRODUCTO */}
      <div className="form-container">
        <h2>Crear nuevo producto</h2>

        <form onSubmit={createProduct}>
          <input
            type="text"
            placeholder="Nombre"
            value={newProduct.nombre}
            onChange={(e) => setNewProduct({ ...newProduct, nombre: e.target.value })}
          />
          <input
            type="number"
            placeholder="Precio"
            value={newProduct.precio}
            onChange={(e) =>
              setNewProduct({ ...newProduct, precio: Number(e.target.value) })
            }
          />
          <input
            type="text"
            placeholder="Descripción"
            value={newProduct.descripcion}
            onChange={(e) =>
              setNewProduct({ ...newProduct, descripcion: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Categoría"
            value={newProduct.categoria}
            onChange={(e) =>
              setNewProduct({ ...newProduct, categoria: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="URL Imagen"
            value={newProduct.url_imagen}
            onChange={(e) =>
              setNewProduct({ ...newProduct, url_imagen: e.target.value })
            }
          />

          <button type="submit">Crear producto</button>
        </form>
      </div>

      {/* FORMULARIO EDITAR PRODUCTO */}
      {editProduct && (
        <div className="form-container edit-form">
          <h2>Editar producto</h2>

          <form onSubmit={updateProduct}>
            <input
              type="text"
              value={editProduct.nombre}
              onChange={(e) => setEditProduct({ ...editProduct, nombre: e.target.value })}
            />
            <input
              type="number"
              value={editProduct.precio}
              onChange={(e) =>
                setEditProduct({ ...editProduct, precio: Number(e.target.value) })
              }
            />
            <input
              type="text"
              value={editProduct.descripcion}
              onChange={(e) =>
                setEditProduct({ ...editProduct, descripcion: e.target.value })
              }
            />
            <input
              type="text"
              value={editProduct.categoria}
              onChange={(e) =>
                setEditProduct({ ...editProduct, categoria: e.target.value })
              }
            />
            <input
              type="text"
              value={editProduct.url_imagen}
              onChange={(e) =>
                setEditProduct({ ...editProduct, url_imagen: e.target.value })
              }
            />

            <button type="submit">Guardar cambios</button>
            <button
              type="button"
              onClick={() => setEditProduct(null)}
              style={{ background: "gray", marginLeft: 10 }}
            >
              Cancelar
            </button>
          </form>
        </div>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <div className="container">
        <h1>MultiShop Electronics</h1>
        <p>Explora nuestros productos tecnológicos</p>

        <div className="grid">
          {products.map((item) => (
            <div className="card" key={item._id}>
              <img src={item.url_imagen} alt={item.nombre} />
              <h3>{item.nombre}</h3>
              <p className="description">{item.descripcion}</p>
              <p className="price">{item.precio.toLocaleString("es-CO")} COP</p>

              <button onClick={() => addToCart(item)}>
                Agregar al carrito
              </button>

              {/* BOTONES CRUD */}
              <button onClick={() => startEdit(item)}>Editar</button>
              <button
                onClick={() => deleteProduct(item._id)}
                style={{ background: "red", marginTop: 5 }}
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
