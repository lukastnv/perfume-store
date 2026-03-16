'use client';

import { Product } from '@/types/product';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { AdminProductService } from '@/lib/admin/data';
import { Package, TrendingUp, DollarSign, AlertCircle } from 'lucide-react';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStock: 0,
    totalValue: 0,
    outOfStock: 0
  });
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    const products = AdminProductService.getAllProducts();
    
    const totalProducts = products.length;
    const lowStock = products.filter(p => p.stock > 0 && p.stock <= 5).length;
    const outOfStock = products.filter(p => p.stock === 0).length;
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    
    setStats({
      totalProducts,
      lowStock,
      totalValue,
      outOfStock
    });

    // Últimos 5 produtos adicionados (simulado)
    setRecentProducts(products.slice(-5).reverse());
  };

  const statCards = [
    {
      title: 'Total de Produtos',
      value: stats.totalProducts,
      icon: Package,
      color: 'bg-blue-500',
      change: '+2 este mês'
    },
    {
      title: 'Estoque Baixo',
      value: stats.lowStock,
      icon: AlertCircle,
      color: 'bg-yellow-500',
      change: 'Atenção necessária'
    },
    {
      title: 'Fora de Estoque',
      value: stats.outOfStock,
      icon: AlertCircle,
      color: 'bg-red-500',
      change: 'Repor urgente'
    },
    {
      title: 'Valor em Estoque',
      value: `R$ ${stats.totalValue.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-green-500',
      change: '+12% este mês'
    }
  ];

  return (
    <AdminLayout title="Dashboard">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Products */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Produtos Recentes</h2>
            <a
              href="/admin/produtos"
              className="text-primary-600 hover:text-primary-700 text-sm"
            >
              Ver todos →
            </a>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Produto</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Marca</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Preço</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Estoque</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-gray-500" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <p className="text-xs text-gray-500">{product.size}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                    <td className="py-3 px-4 text-gray-600">R$ {product.price.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${
                        product.stock === 0 ? 'text-red-600' : 
                        product.stock <= 5 ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        product.stock === 0 ? 'bg-red-100 text-red-700' : 
                        product.stock <= 5 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {product.stock === 0 ? 'Fora de estoque' : 
                         product.stock <= 5 ? 'Estoque baixo' : 'Em estoque'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/admin/produtos?action=new"
              className="flex items-center justify-center px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Adicionar Produto
            </a>
            <a
              href="/admin/produtos?filter=low-stock"
              className="flex items-center justify-center px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
            >
              Ver Estoque Baixo
            </a>
            <a
              href="/admin/produtos?filter=out-of-stock"
              className="flex items-center justify-center px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Ver Fora de Estoque
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
