'use client';

import Link from 'next/link';
import { ShoppingBag, Trash2, ArrowRight, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import styles from './CartPage.module.css';

interface CartItem {
  id: string;
  name: string;
  category: string;
  material: string;
  price: number;
  currency: string;
  image: string;
  qty: number;
  weight: string;
}

const INITIAL_ITEMS: CartItem[] = [
  {
    id: '1', name: 'Diamond Choker Necklace', category: 'Necklace', material: 'Diamond',
    price: 99000, currency: '৳', weight: '12.4g', qty: 1,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=200&h=200&fit=crop&q=80',
  },
  {
    id: '3', name: 'Pearl Drop Earrings', category: 'Earrings', material: 'Gold',
    price: 19900, currency: '৳', weight: '8.2g', qty: 1,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=200&h=200&fit=crop&q=80',
  },
];

export function CartPage() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_ITEMS);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
        .filter((item) => item.qty > 0)
    );
  };

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const currency = items[0]?.currency ?? '৳';
  const fmt = (n: number) => `${currency} ${n.toLocaleString('en-BD')}`;

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">✦ Shopping</span>
          <h1 className={styles.title}>Your Cart</h1>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <ShoppingBag size={56} strokeWidth={1} className={styles.emptyIcon} />
            <h2 className={styles.emptyTitle}>Your cart is empty</h2>
            <p className={styles.emptyText}>Discover our handcrafted jewelry collections and add pieces you love.</p>
            <Link href="/collections" className="btn btn-primary">
              Browse Collections <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className={styles.layout}>
            {/* Items */}
            <div className={styles.itemsList}>
              {items.map((item) => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.itemImageWrap}>
                    <Image src={item.image} alt={item.name} fill sizes="100px" className={styles.itemImage} />
                  </div>
                  <div className={styles.itemInfo}>
                    <p className={styles.itemCategory}>{item.category} · {item.material}</p>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <p className={styles.itemWeight}>{item.weight}</p>
                    <p className={styles.itemPrice}>{fmt(item.price)}</p>
                  </div>
                  <div className={styles.itemControls}>
                    <div className={styles.qtyRow}>
                      <button className={styles.qtyBtn} onClick={() => updateQty(item.id, -1)} aria-label="Decrease">
                        <Minus size={13} />
                      </button>
                      <span className={styles.qty}>{item.qty}</span>
                      <button className={styles.qtyBtn} onClick={() => updateQty(item.id, 1)} aria-label="Increase">
                        <Plus size={13} />
                      </button>
                    </div>
                    <button className={styles.removeBtn} onClick={() => remove(item.id)} aria-label="Remove item">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className={styles.summary}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>

              <div className={styles.summaryRows}>
                <div className={styles.summaryRow}>
                  <span>Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
                  <span>{fmt(subtotal)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Delivery</span>
                  <span className={styles.free}>Free</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Packing & Insurance</span>
                  <span>{fmt(500)}</span>
                </div>
              </div>

              <div className={styles.totalRow}>
                <span>Total</span>
                <span className={styles.totalPrice}>{fmt(subtotal + 500)}</span>
              </div>

              <button className={`btn btn-primary ${styles.checkoutBtn}`}>
                Proceed to Checkout <ArrowRight size={16} />
              </button>

              <Link href="/collections" className={`btn btn-ghost ${styles.continueBtn}`}>
                Continue Shopping
              </Link>

              <div className={styles.trustBadges}>
                {['Secure Payment', 'Free Returns', 'Certified Gold'].map((t) => (
                  <span key={t} className={styles.trustBadge}>✓ {t}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
