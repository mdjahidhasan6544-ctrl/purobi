'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { use } from 'react';
import Image from 'next/image';
import { apiUrl } from '@/lib/api';
import type { Product } from '@/lib/types';
import { getErrorMessage } from '@/lib/types';
import styles from '../../../admin.module.css';

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { data: session } = useSession();
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    category: 'NECKLACE',
    material: 'GOLD',
    price: '',
    stock: '0',
    description: '',
    media: [] as { url: string; type: string; alt: string }[],
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(apiUrl(`/api/products/${id}`));
        if (!res.ok) throw new Error('Failed to fetch product');
        const product = (await res.json()) as Product;
        
        setFormData({
          name: product.name,
          category: product.category || 'NECKLACE',
          material: product.material || 'GOLD',
          price: product.price?.toString() || '0',
          stock: product.stock?.toString() || '0',
          description: product.description || '',
          media: product.media || [],
        });
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to fetch product'));
      } finally {
        setFetching(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch(apiUrl('/api/upload'), {
        method: 'POST',
        body: form,
      });

      if (!res.ok) throw new Error('Upload failed');
      const data = (await res.json()) as { url: string };
      
      setFormData(prev => ({
        ...prev,
        media: [...prev.media, { url: data.url, type: 'IMAGE', alt: prev.name || 'Product Image' }]
      }));
    } catch (err) {
      alert(getErrorMessage(err, 'Upload failed'));
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      media: prev.media.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(apiUrl(`/api/admin/products/${id}`), {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.accessToken || ''}`
        },
        body: JSON.stringify({
          name: formData.name,
          category: formData.category,
          material: formData.material,
          price: Number(formData.price),
          stock: Number(formData.stock),
          description: formData.description,
          media: formData.media,
        }),
      });

      if (!res.ok) {
        const errData = (await res.json()) as { message?: string };
        throw new Error(errData.message || 'Failed to update product');
      }

      router.push('/admin/products');
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update product'));
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div style={{ padding: '2rem' }}>Loading product details...</div>;
  }

  return (
    <div className={styles.pageSection}>
      <div>
        <Link href="/admin/products" className={styles.backLink}>&larr; Back to Products</Link>
        <h2 className={styles.sectionTitle} style={{ marginTop: '0.9rem' }}>Edit Product</h2>
        <p className={styles.sectionDescription}>Refine presentation, pricing, and inventory details for this piece.</p>
      </div>

      {error && (
        <div className={styles.errorBox}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.formCard}>
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label className={styles.label}>Product Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formColumns}>
            <div className={styles.field}>
              <label className={styles.label}>Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className={styles.select}
              >
                <option value="NECKLACE">Necklace</option>
                <option value="BANGLES">Bangles</option>
                <option value="EARRINGS">Earrings</option>
                <option value="RINGS">Rings</option>
                <option value="SETS">Sets</option>
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Material</label>
              <select 
                value={formData.material}
                onChange={(e) => setFormData({...formData, material: e.target.value})}
                className={styles.select}
              >
                <option value="GOLD">Gold</option>
                <option value="SILVER">Silver</option>
                <option value="DIAMOND">Diamond</option>
                <option value="MIXED">Mixed</option>
              </select>
            </div>
          </div>

          <div className={styles.formColumns}>
            <div className={styles.field}>
              <label className={styles.label}>Price (৳)</label>
              <input 
                type="number" 
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className={styles.input}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Stock Quantity</label>
              <input 
                type="number" 
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
                className={styles.input}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Description (Rich Text)</label>
            <textarea 
              rows={6}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className={styles.textarea}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Media Upload (Cloudinary)</label>
            <div className={styles.uploadBox}>
              <p style={{ marginBottom: '1rem' }}>Select a file to upload</p>
              <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} style={{ marginBottom: '1rem' }} />
              {uploading && <p>Uploading...</p>}
            </div>
            
            {formData.media.length > 0 && (
              <div className={styles.mediaGrid}>
                {formData.media.map((m, idx) => (
                  <div key={idx} className={styles.mediaCard}>
                    <Image src={m.url} alt={m.alt} width={180} height={180} className={styles.mediaImage} />
                    <button 
                      type="button" 
                      onClick={() => handleRemoveImage(idx)}
                      className={styles.removeButton}
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={styles.formActions}>
            <button 
              type="submit" 
              disabled={loading}
              className={styles.primaryButton}
            >
              {loading ? 'Saving...' : 'Update Product'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
