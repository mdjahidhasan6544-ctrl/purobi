import Link from 'next/link';
import { apiUrl } from '@/lib/api';
import type { Product } from '@/lib/types';
import styles from '../admin.module.css';

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(apiUrl('/api/products'), {
      cache: 'no-store'
    });

    if (!res.ok) {
      return [];
    }

    const text = await res.text();
    if (!text) {
      return [];
    }

    const json = JSON.parse(text);
    return (json.data || []) as Product[];
  } catch {
    return [];
  }
}

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div className={styles.pageSection}>
      <div className={styles.toolbar}>
        <div>
          <h2 className={styles.sectionTitle}>Products Management</h2>
          <p className={styles.sectionDescription}>Curate launches, refine the catalog, and keep inventory client-ready.</p>
        </div>
        <Link href="/admin/products/new" className={styles.primaryButton}>
          + Add New Product
        </Link>
      </div>
      
      <div className={styles.panel}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className={styles.emptyState}>
                  No products found. Click &quot;+ Add New Product&quot; to create one.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>৳ {product.price}</td>
                  <td>{product.stock}</td>
                  <td>
                    <span
                      className={`${styles.badge} ${
                        product.status === 'LIVE'
                          ? styles.badgeLive
                          : product.status === 'SCHEDULED'
                            ? styles.badgeScheduled
                            : styles.badgeDraft
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <Link href={`/admin/products/${product.id}/edit`}>
                      <button className={styles.actionButton}>Edit</button>
                    </Link>
                  </td>
                </tr>
              ))
            )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
