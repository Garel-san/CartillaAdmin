import styles from "./OrderCard.module.css";
import { Order, OrderStatus } from "@/types";

interface OrderCardProps {
  order: Order;
  onStatusChange: (id: string, status: OrderStatus) => void;
}

const statusConfig = {
  PENDING: {
    label: "Pendiente",
    next: "IN_PROGRESS" as OrderStatus,
    nextLabel: "Iniciar",
    color: "pending",
  },
  IN_PROGRESS: {
    label: "En preparación",
    next: "READY" as OrderStatus,
    nextLabel: "Listo",
    color: "progress",
  },
  READY: { label: "Listo", next: null, nextLabel: "", color: "ready" },
  CANCELLED: { label: "Cancelado", next: null, nextLabel: "", color: "danger" },
};

function timeAgo(dateStr: string) {
  const mins = Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000);
  if (mins < 1) return "ahora";
  if (mins === 1) return "hace 1 min";
  return `hace ${mins} min`;
}

export default function OrderCard({ order, onStatusChange }: OrderCardProps) {
  const config = statusConfig[order.status];
  const total = order.items.reduce(
    (s, i) => s + i.product.price * i.quantity,
    0,
  );

  return (
    <div className={`${styles.card} ${styles[config.color]}`}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.table}>{order.table || "Sin mesa"}</span>
          <span className={styles.time}>{timeAgo(order.createdAt)}</span>
        </div>
        <span className={`${styles.badge} ${styles[`badge_${config.color}`]}`}>
          {config.label}
        </span>
      </div>

      <ul className={styles.items}>
        {order.items.map((item) => (
          <li key={item.id} className={styles.item}>
            <span className={styles.itemQty}>{item.quantity}×</span>
            <span className={styles.itemName}>{item.product.name}</span>
          </li>
        ))}
      </ul>

      <div className={styles.footer}>
        <span className={styles.total}>${total.toLocaleString("es-AR")}</span>
        <div className={styles.actions}>
          <button
            className={styles.cancelBtn}
            onClick={() => onStatusChange(order.id, "CANCELLED")}
          >
            Cancelar
          </button>
          {config.next && (
            <button
              className={styles.nextBtn}
              onClick={() => onStatusChange(order.id, config.next!)}
            >
              {config.nextLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
