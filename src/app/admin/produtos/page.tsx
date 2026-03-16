'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import { AdminProductService } from '@/lib/admin/data';
import { Product } from '@/types/product';
import { Plus, Edit, Trash2, Search, Package, AlertTriangle } from 'lucide-react';

export default function AdminProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    // Verificar filtros da URL
    const urlFilter = searchParams.get('filter');
    if (urlFilter) {
      setFilter(urlFilter);
    }
  }, [searchParams]);

  useEffect(() => {
    applyFilters();
  }, [products, searchTerm, filter]);

  const loadProducts = () => {
    const allProducts = AdminProductService.getAllProducts();
    setProducts(allProducts);
  };

  const applyFilters = () => {
    let filtered = [...products];

    // Aplicar filtro de busca
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Aplicar filtro de status
    if (filter === 'low-stock') {
      filtered = filtered.filter(p => p.stock > 0 && p.stock <= 5);
    } else if (filter === 'out-of-stock') {
      filtered = filtered.filter(p => p.stock === 0);
    } else if (filter === 'in-stock') {
      filtered = filtered.filter(p => p.stock > 5);
    }

    setFilteredProducts(filtered);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      const success = AdminProductService.deleteProduct(id);
      if (success) {
        loadProducts();
      } else {
        alert('Erro ao excluir produto');
      }
    }
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { text: 'Fora de estoque', color: 'red' };
    if (stock <= 5) return { text: 'Estoque baixo', color: 'yellow' };
    return { text: 'Em estoque', color: 'green' };
  };

  const getStatusBadge = (stock: number) => {
    const status = getStockStatus(stock);
    return `bg-${status.color}-100 text-${status.color}-700`;
  };

  return (
    <AdminLayout title="Produtos">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Todos os produtos</option>
              <option value="in-stock">Em estoque</option>
              <option value="low-stock">Estoque baixo</option>
              <option value="out-of-stock">Fora de estoque</option>
            </select>
            
            <a
              href="/admin/produtos/new"
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Adicionar Produto</span>
            </a>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Em Estoque</p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter(p => p.stock > 5).length}
                </p>
              </div>
              <Package className="w-8 h-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Estoque Baixo</p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter(p => p.stock > 0 && p.stock <= 5).length}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Fora de Estoque</p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter(p => p.stock === 0).length}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Produto</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Marca</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Preço</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Estoque</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredProducts.map((product) => {
                  const stockStatus = getStockStatus(product.stock);
                  return (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                            <Package className="w-6 h-6 text-gray-500" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{product.name}</p>
                            <p className="text-sm text-gray-500">{product.size}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">{product.brand}</td>
                      <td className="py-4 px-6 text-gray-600">R$ {product.price.toFixed(2)}</td>
                      <td className="py-4 px-6">
                        <span className={`font-medium ${
                          product.stock === 0 ? 'text-red-600' : 
                          product.stock <= 5 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          product.stock === 0 ? 'bg-red-100 text-red-700' : 
                          product.stock <= 5 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {stockStatus.text}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <a
                            href={`/admin/produtos/edit/${product.id}`}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Edit className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Nenhum produto encontrado</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
