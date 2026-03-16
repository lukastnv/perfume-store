import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Award, Users, Truck, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-dark-900">
              Sobre a Perfume Store
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Há mais de 10 anos trazendo as melhores fragrâncias do mundo para você
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6 text-dark-900">
                Nossa História
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Fundada em 2014, a Perfume Store nasceu do amor pela perfumaria e pelo desejo 
                de compartilhar as melhores fragrâncias do mundo com o público brasileiro.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Começamos como uma pequena boutique e crescemos para nos tornarmos uma das 
                referências em perfumes premium no país, sempre mantendo nosso compromisso 
                com qualidade e autenticidade.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Cada perfume em nossa coleção é cuidadosamente selecionado por nossos especialistas, 
                garantindo que você tenha acesso apenas às melhores opções das marcas mais renomadas.
              </p>
            </div>
            
            <div className="relative h-96 bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                <Heart className="w-24 h-24 text-primary-600" />
              </div>
            </div>
          </div>
          
          {/* Values */}
          <div className="mb-20">
            <h2 className="text-3xl font-serif font-bold mb-12 text-dark-900 text-center">
              Nossos Valores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-dark-900">Qualidade</h3>
                <p className="text-gray-600">
                  Produtos 100% originais e garantia de autenticidade
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-dark-900">Atendimento</h3>
                <p className="text-gray-600">
                  Equipe especializada pronta para ajudar na escolha ideal
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-dark-900">Eficiência</h3>
                <p className="text-gray-600">
                  Entrega rápida e segura para todo o Brasil
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-dark-900">Paixão</h3>
                <p className="text-gray-600">
                  Amor pelo que fazemos em cada detalhe
                </p>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="bg-dark-900 text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl font-serif font-bold mb-8">
              Números que Falam por Si
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold text-primary-500 mb-2">10+</div>
                <div className="text-gray-300">Anos de Experiência</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-500 mb-2">50K+</div>
                <div className="text-gray-300">Clientes Satisfeitos</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-500 mb-2">200+</div>
                <div className="text-gray-300">Marcas Premium</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-500 mb-2">100%</div>
                <div className="text-gray-300">Produtos Originais</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
