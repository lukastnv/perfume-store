'use client';

import AdminLayout from '@/components/admin/AdminLayout';
import { Settings, Clock } from 'lucide-react';

export default function AdminConfiguracoesPage() {
  return (
    <AdminLayout title="Configurações">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-3">
          <Settings className="w-8 h-8 text-primary-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Configurações do Sistema</h1>
            <p className="text-gray-600">Gerencie as configurações da sua loja</p>
          </div>
        </div>

        {/* Coming Soon Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center">
            <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Em breve</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Esta página está em desenvolvimento. Em breve você poderá configurar:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 max-w-2xl mx-auto">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Configurações da Loja</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Nome e logo da loja</li>
                  <li>• Informações de contato</li>
                  <li>• Redes sociais</li>
                  <li>• Política de privacidade</li>
                </ul>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Configurações de Vendas</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Formas de pagamento</li>
                  <li>• Frete e entrega</li>
                  <li>• Impostos e taxas</li>
                  <li>• Configurações de WhatsApp</li>
                </ul>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Configurações de Estoque</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Alertas de estoque baixo</li>
                  <li>• Notificações automáticas</li>
                  <li>• Gestão de fornecedores</li>
                  <li>• Relatórios de vendas</li>
                </ul>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Configurações Avançadas</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Integração com Firebase</li>
                  <li>• Backup de dados</li>
                  <li>• API e webhooks</li>
                  <li>• Análise e métricas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Status Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <Settings className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">Status do Sistema</h3>
              <p className="text-blue-700 text-sm">
                O sistema está funcionando normalmente. Todas as funcionalidades básicas estão disponíveis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
