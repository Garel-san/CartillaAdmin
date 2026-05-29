"use client";
import { useEffect, useState } from "react";
import {
  getMenu,
  createCategory,
  updateCategory,
  deleteCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/api";
import { mockCategories, TENANT_ID } from "@/lib/mock";
import { Category, Product } from "@/types";
import styles from "./page.module.css";

type Modal =
  | { type: "new-category" }
  | { type: "edit-category"; category: Category }
  | { type: "new-product"; categoryId: string }
  | { type: "edit-product"; product: Product }
  | null;

export default function MenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [modal, setModal] = useState<Modal>(null);
  const [saving, setSaving] = useState(false);

  // Form state
  const [catName, setCatName] = useState("");
  const [prodName, setProdName] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodImage, setProdImage] = useState("");
  const [prodCatId, setProdCatId] = useState("");
  const [prodAvail, setProdAvail] = useState(true);

  useEffect(() => {
    getMenu(TENANT_ID)
      .then((data) => setCategories(data?.categories ?? mockCategories))
      .catch(() => setCategories(mockCategories));
  }, []);

  function openModal(m: Modal) {
    setModal(m);
    if (m?.type === "edit-category") {
      setCatName(m.category.name);
    }
    if (m?.type === "new-category") {
      setCatName("");
    }
    if (m?.type === "new-product") {
      setProdName("");
      setProdDesc("");
      setProdPrice("");
      setProdImage("");
      setProdCatId(m.categoryId);
      setProdAvail(true);
    }
    if (m?.type === "edit-product") {
      setProdName(m.product.name);
      setProdDesc(m.product.description ?? "");
      setProdPrice(String(m.product.price));
      setProdImage(m.product.imageUrl ?? "");
      setProdCatId(m.product.categoryId);
      setProdAvail(m.product.available);
    }
  }

  async function handleSaveCategory() {
    if (!catName.trim()) return;
    setSaving(true);
    try {
      if (modal?.type === "new-category") {
        const cat = await createCategory(TENANT_ID, catName).catch(() => ({
          id: `cat-${Date.now()}`,
          name: catName,
          position: categories.length,
          products: [],
        }));
        setCategories((prev) => [...prev, cat]);
      } else if (modal?.type === "edit-category") {
        await updateCategory(modal.category.id, catName).catch(() => {});
        setCategories((prev) =>
          prev.map((c) =>
            c.id === modal.category.id ? { ...c, name: catName } : c,
          ),
        );
      }
      setModal(null);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteCategory(id: string) {
    if (!confirm("¿Eliminás esta categoría y todos sus productos?")) return;
    await deleteCategory(id).catch(() => {});
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }

  async function handleSaveProduct() {
    if (!prodName.trim() || !prodPrice) return;
    setSaving(true);
    const data = {
      name: prodName,
      description: prodDesc,
      price: Number(prodPrice),
      imageUrl: prodImage,
      categoryId: prodCatId,
      available: prodAvail,
    };
    try {
      if (modal?.type === "new-product") {
        const prod = await createProduct(data).catch(() => ({
          ...data,
          id: `p-${Date.now()}`,
          position: 0,
        }));
        setCategories((prev) =>
          prev.map((c) =>
            c.id === prodCatId ? { ...c, products: [...c.products, prod] } : c,
          ),
        );
      } else if (modal?.type === "edit-product") {
        await updateProduct(modal.product.id, data).catch(() => {});
        setCategories((prev) =>
          prev.map((c) => ({
            ...c,
            products: c.products.map((p) =>
              p.id === modal.product.id ? { ...p, ...data } : p,
            ),
          })),
        );
      }
      setModal(null);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProduct(catId: string, prodId: string) {
    if (!confirm("¿Eliminás este producto?")) return;
    await deleteProduct(prodId).catch(() => {});
    setCategories((prev) =>
      prev.map((c) =>
        c.id === catId
          ? { ...c, products: c.products.filter((p) => p.id !== prodId) }
          : c,
      ),
    );
  }

  async function toggleAvailable(prod: Product) {
    await updateProduct(prod.id, { available: !prod.available }).catch(
      () => {},
    );
    setCategories((prev) =>
      prev.map((c) => ({
        ...c,
        products: c.products.map((p) =>
          p.id === prod.id ? { ...p, available: !p.available } : p,
        ),
      })),
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <h1 className={styles.title}>Menú</h1>
        <button
          className={styles.addCatBtn}
          onClick={() => openModal({ type: "new-category" })}
        >
          + Nueva categoría
        </button>
      </div>

      <div className={styles.categories}>
        {categories.map((cat) => (
          <div key={cat.id} className={styles.catSection}>
            <div className={styles.catHeader}>
              <h2 className={styles.catName}>{cat.name}</h2>
              <div className={styles.catActions}>
                <button
                  className={styles.iconBtn}
                  onClick={() =>
                    openModal({ type: "edit-category", category: cat })
                  }
                >
                  ✏️
                </button>
                <button
                  className={styles.iconBtn}
                  onClick={() => handleDeleteCategory(cat.id)}
                >
                  🗑️
                </button>
                <button
                  className={styles.addProdBtn}
                  onClick={() =>
                    openModal({ type: "new-product", categoryId: cat.id })
                  }
                >
                  + Producto
                </button>
              </div>
            </div>

            <div className={styles.products}>
              {cat.products.length === 0 && (
                <p className={styles.emptyProd}>Sin productos aún</p>
              )}
              {cat.products.map((prod) => (
                <div
                  key={prod.id}
                  className={`${styles.prodRow} ${!prod.available ? styles.unavailable : ""}`}
                >
                  <div className={styles.prodInfo}>
                    <span className={styles.prodName}>{prod.name}</span>
                    {prod.description && (
                      <span className={styles.prodDesc}>
                        {prod.description}
                      </span>
                    )}
                  </div>
                  <div className={styles.prodRight}>
                    <span className={styles.prodPrice}>
                      ${Number(prod.price).toLocaleString("es-AR")}
                    </span>
                    <button
                      className={`${styles.availToggle} ${prod.available ? styles.availOn : styles.availOff}`}
                      onClick={() => toggleAvailable(prod)}
                    >
                      {prod.available ? "Activo" : "Pausado"}
                    </button>
                    <button
                      className={styles.iconBtn}
                      onClick={() =>
                        openModal({ type: "edit-product", product: prod })
                      }
                    >
                      ✏️
                    </button>
                    <button
                      className={styles.iconBtn}
                      onClick={() => handleDeleteProduct(cat.id, prod.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div className={styles.overlay} onClick={() => setModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>
              {modal.type === "new-category" && "Nueva categoría"}
              {modal.type === "edit-category" && "Editar categoría"}
              {modal.type === "new-product" && "Nuevo producto"}
              {modal.type === "edit-product" && "Editar producto"}
            </h3>

            {(modal.type === "new-category" ||
              modal.type === "edit-category") && (
              <div className={styles.fields}>
                <label className={styles.label}>Nombre</label>
                <input
                  className={styles.input}
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="Ej: Sanguches"
                />
              </div>
            )}

            {(modal.type === "new-product" ||
              modal.type === "edit-product") && (
              <div className={styles.fields}>
                <label className={styles.label}>Nombre *</label>
                <input
                  className={styles.input}
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  placeholder="Ej: Cappuccino"
                />

                <label className={styles.label}>Descripción</label>
                <textarea
                  className={styles.textarea}
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  placeholder="Descripción breve..."
                  rows={2}
                />

                <label className={styles.label}>Precio *</label>
                <input
                  className={styles.input}
                  type="number"
                  value={prodPrice}
                  onChange={(e) => setProdPrice(e.target.value)}
                  placeholder="Ej: 1800"
                />

                <label className={styles.label}>URL de imagen</label>
                <input
                  className={styles.input}
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  placeholder="https://..."
                />

                <label className={styles.label}>Categoría</label>
                <select
                  className={styles.input}
                  value={prodCatId}
                  onChange={(e) => setProdCatId(e.target.value)}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <label className={styles.checkLabel}>
                  <input
                    type="checkbox"
                    checked={prodAvail}
                    onChange={(e) => setProdAvail(e.target.checked)}
                  />
                  Disponible
                </label>
              </div>
            )}

            <div className={styles.modalActions}>
              <button
                className={styles.cancelModalBtn}
                onClick={() => setModal(null)}
              >
                Cancelar
              </button>
              <button
                className={styles.saveBtn}
                onClick={
                  modal.type.includes("category")
                    ? handleSaveCategory
                    : handleSaveProduct
                }
                disabled={saving}
              >
                {saving ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
