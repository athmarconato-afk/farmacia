import { PrismaClient } from '@prisma/client';
import ProductCard from '@/src/components/ProductCard';

// Adicionado para evitar que as categorias fiquem presas em cache antiga
export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

// Dicionário de títulos
const categoryTitles: Record<string, string> = {
  'medicamentos': 'Medicamentos',
  'saude-cardiovascular': 'Saúde Cardiovascular',
  'injecoes-seringas': 'Injeções & Seringas',
  'curativo-banda': 'Curativo & Banda',
  'higiene-bucal': 'Higiene Bucal',
  'pediatria': 'Pediatria',
  'suplementos': 'Suplementos',
  'dermocosmeticos': 'Dermocosméticos'
};

// Dicionário de descrições
const descricoes: Record<string, string> = {
  'medicamentos': 'Medicamentos de marca e genéricos com os melhores preços e segurança.',
  'saude-cardiovascular': 'Produtos essenciais para o cuidado do seu coração e controle de pressão.',
  'injecoes-seringas': 'Materiais estéreis e descartáveis para aplicações seguras.',
  'curativo-banda': 'Tudo o que você precisa para montar seu kit de primeiros socorros.',
  'higiene-bucal': 'Mantenha seu sorriso limpo e saudável com nossa linha de higiene oral.',
  'pediatria': 'Cuidado especial, seguro e delicado para a saúde dos pequenos.',
  'suplementos': 'Vitaminas e nutrientes essenciais para turbinar sua imunidade e energia.',
  'dermocosmeticos': 'Os melhores produtos para o cuidado diário e beleza da sua pele.'
};

export default async function CategoryPage({ params }: any) {
  // Aguardamos a URL carregar e pegamos o slug com segurança
  const resolvedParams = await params;
  
  // Pegamos o slug
  const slug = resolvedParams.slug || resolvedParams.categoria || '';

  // Pegamos o título e a descrição baseados no slug
  const title = categoryTitles[slug] || `Categoria não registrada: ${slug}`;
  const descricaoDaPagina = descricoes[slug] || 'Confira os produtos disponíveis nesta categoria.';

  // Busca os produtos no banco de dados filtrando pelo slug
  const products = await prisma.product.findMany({
    where: { category: slug }
  });

  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            {title}
          </h1>
          <p className="text-slate-500 text-lg">
            {descricaoDaPagina}
          </p>
        </div>

        {/* Feedback caso não tenha produtos cadastrados */}
        {products.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-700 mb-2">Nenhum produto cadastrado ainda</h2>
            <p className="text-slate-500">Vá no Prisma Studio e adicione um produto preenchendo o campo category com: <strong>{slug}</strong></p>
          </div>
        ) : (
          /* Grid de Produtos */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product: any) => {
              // Verifica o preço original (em português ou inglês)
              const precoOriginalCru = product.originalPrice || product.precoOriginal || null;
              
              // Pega o caminho correto da imagem vindo do banco de dados
              const caminhoDaImagem = product.imageUrl || product.imagemUrl || null;

              return (
                <ProductCard 
                  key={product.id} 
                  produto={{
                    id: product.id,
                    nome: product.name || product.nome || 'Produto sem nome',
                    preco: Number(product.price || product.preco || 0),
                    description: product.description || product.descricao || null,
                    
                    // 👇 TRUQUE MÁGICO AQUI TAMBÉM: Injetando os 3 nomes para o carrinho 👇
                    imagemUrl: caminhoDaImagem,
                    imageUrl: caminhoDaImagem,
                    image: caminhoDaImagem,
                    
                    originalPrice: precoOriginalCru ? Number(precoOriginalCru) : null,
                    rating: product.rating || product.avaliacao ? Number(product.rating || product.avaliacao) : undefined,
                    reviews: product.reviews || product.avaliacoes || undefined,
                    badge: product.badge || product.etiqueta || undefined,
                    badgeColor: product.badgeColor || product.corEtiqueta || undefined,
                  }} 
                />
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}