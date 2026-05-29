"use client";
import { useEffect, useState } from "react";
import OrderCard from "@/components/OrderCard/OrderCard";
import { getOrders, updateOrderStatus } from "@/lib/api";
import { mockOrders, TENANT_ID } from "@/lib/mock";
import { Order, OrderStatus } from "@/types";
import styles from "./page.module.css";

const COLUMNS: { status: OrderStatus; label: string; color: string }[] = [
  { status: "PENDING", label: "Pendiente", color: "pending" },
  { status: "IN_PROGRESS", label: "En preparación", color: "progress" },
  { status: "READY", label: "Listo", color: "ready" },
];

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    getOrders(TENANT_ID)
      .then((data) => setOrders(data?.orders ?? mockOrders))
      .catch(() => setOrders(mockOrders));
  }, []);

  function handleStatusChange(id: string, status: OrderStatus) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    updateOrderStatus(id, status).catch(() => {});
  }

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <h1 className={styles.title}>Órdenes</h1>
        <span className={styles.count}>
          {orders.filter((o) => o.status !== "CANCELLED").length} activas
        </span>
      </div>

      <div className={styles.kanban}>
        {COLUMNS.map((col) => {
          const colOrders = orders.filter((o) => o.status === col.status);
          return (
            <div key={col.status} className={styles.column}>
              <div className={`${styles.colHeader} ${styles[col.color]}`}>
                <span className={styles.colLabel}>{col.label}</span>
                <span className={styles.colCount}>{colOrders.length}</span>
              </div>
              <div className={styles.colBody}>
                {colOrders.length === 0 ? (
                  <p className={styles.empty}>Sin órdenes</p>
                ) : (
                  colOrders.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      onStatusChange={handleStatusChange}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
