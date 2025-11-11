import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../services/supabaseService';
import { Product } from '../../types';

const AdminProductFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchProduct = useCallback(async (productId: number) => {
    setLoading(true);
    const { data, error: fetchError } = await supabase.from('products').select('*');
    if (fetchError) {
      setError('Failed to fetch product');
    } else {
      const product = data?.find((p: Product) => p.id === productId);
      if (product) {
        setName(product.name);
        setPrice(String(product.price));
        setDescription(product.description);
        setImageUrl(product.image_url);
      } else {
        setError('Product not found');
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isEditing && id) {
      fetchProduct(parseInt(id, 10));
    }
  }, [isEditing, id, fetchProduct]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      // Create a preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const productData = {
      name,
      price: parseFloat(price),
      description,
      image_url: imageUrl, // The mock service will use this directly
    };

    if (isEditing) {
      const { error: updateError } = await supabase.from('products').update({ ...productData, id: parseInt(id!, 10) });
      if (updateError) {
        setError(updateError.message);
      } else {
        navigate('/admin/dashboard', { state: { message: 'Product updated successfully!' } });
      }
    } else {
      const { error: insertError } = await supabase.from('products').insert([productData]);
      if (insertError) {
        setError(insertError.message);
      } else {
        navigate('/admin/dashboard', { state: { message: 'Product created successfully!' } });
      }
    }

    setLoading(false);
  };
  
  if (loading && isEditing) return <p>Loading product...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-10 divide-y divide-gray-900/10">
      <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3">
        <div className="px-4 sm:px-0">
          <h2 className="text-2xl font-semibold leading-7 text-gray-900">{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
          <p className="mt-1 text-sm leading-6 text-gray-600">
            {isEditing ? 'Update the details of the existing product.' : 'Fill in the details for the new product.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl md:col-span-2">
          <div className="px-4 py-6 sm:p-8">
            <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-4">
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">Product Name</label>
                <div className="mt-2">
                  <input type="text" name="name" id="name" required value={name} onChange={e => setName(e.target.value)} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="price" className="block text-sm font-medium leading-6 text-gray-900">Price</label>
                <div className="mt-2">
                  <input type="number" name="price" id="price" required step="0.01" value={price} onChange={e => setPrice(e.target.value)} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                </div>
              </div>

              <div className="col-span-full">
                <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900">Description</label>
                <div className="mt-2">
                  <textarea id="description" name="description" rows={3} required value={description} onChange={e => setDescription(e.target.value)} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"></textarea>
                </div>
              </div>

              <div className="col-span-full">
                <label htmlFor="photo" className="block text-sm font-medium leading-6 text-gray-900">Product Image</label>
                <div className="mt-2 flex items-center gap-x-3">
                    {imageUrl && <img src={imageUrl} alt="Product Preview" className="h-24 w-24 object-cover rounded-md" />}
                    {!imageUrl && <div className="h-24 w-24 bg-gray-200 rounded-md flex items-center justify-center text-gray-500">No Image</div>}
                    <input type="file" onChange={handleImageChange} accept="image/*" className="block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"/>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-x-6 border-t border-gray-900/10 px-4 py-4 sm:px-8">
            <button type="button" onClick={() => navigate('/admin/dashboard')} className="text-sm font-semibold leading-6 text-gray-900">Cancel</button>
            <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:bg-indigo-400">
              {loading ? 'Saving...' : 'Save Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminProductFormPage;
