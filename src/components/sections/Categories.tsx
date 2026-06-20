import Link from 'next/link';
import { 
  Pill, 
  Heart, 
  Syringe, 
  Bandage, 
  Smile, 
  Baby, 
  Zap, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';

// Array com os dados exatos das suas categorias (textos, slugs, cores e ícones)
const categoriasArray = [
  { 
    nome: 'Medicamentos', 
    desc: 'Prescritos e sem prescrição', 
    slug: 'medicamentos', 
    icon: Pill, 
    qtde: '1.200+', 
    corFundo: 'bg-red-50', 
    corIcone: 'text-red-600' 
  },
  { 
    nome: 'Saúde Cardiovascular', 
    desc: 'Coração e pressão arterial', 
    slug: 'saude-cardiovascular', 
    icon: Heart, 
    qtde: '340+', 
    corFundo: 'bg-red-50', 
    corIcone: 'text-red-600' 
  },
  { 
    nome: 'Injeções & Seringas', 
    desc: 'Produtos para aplicação', 
    slug: 'injecoes-seringas', 
    icon: Syringe, 
    qtde: '180+', 
    corFundo: 'bg-emerald-50', 
    corIcone: 'text-emerald-600' 
  },
  { 
    nome: 'Curativo & Banda', 
    desc: 'Primeiros socorros', 
    slug: 'curativo-banda', 
    icon: Bandage, 
    qtde: '290+', 
    corFundo: 'bg-slate-50', 
    corIcone: 'text-slate-700' 
  },
  { 
    nome: 'Higiene Bucal', 
    desc: 'Dentes e gengivas saudáveis', 
    slug: 'higiene-bucal', 
    icon: Smile, 
    qtde: '150+', 
    corFundo: 'bg-emerald-50', 
    corIcone: 'text-emerald-600' 
  },
  { 
    nome: 'Pediatria', 
    desc: 'Cuidado para crianças', 
    slug: 'pediatria', 
    icon: Baby, 
    qtde: '210+', 
    corFundo: 'bg-red-50', 
    corIcone: 'text-red-600' 
  },
  { 
    nome: 'Suplementos', 
    desc: 'Vitaminas e nutrientes', 
    slug: 'suplementos', 
    icon: Zap, 
    qtde: '480+', 
    corFundo: 'bg-slate-50', 
    corIcone: 'text-slate-700' 
  },
  { 
    nome: 'Dermocosméticos', 
    desc: 'Pele e beleza', 
    slug: 'dermocosmeticos', 
    icon: Sparkles, 
    qtde: '320+', 
    corFundo: 'bg-emerald-50', 
    corIcone: 'text-emerald-600' 
  },
];

export default function Categories() {
  return (
    // 👇 AQUI ESTÁ A MÁGICA: Adicionei o id="categorias" nesta linha
    <section id="categorias" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título da Seção */}
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-3xl font-bold text-slate-900">Nossas Categorias</h2>
          <p className="text-slate-500 mt-2">Encontre o que você precisa por área</p>
        </div>

        {/* Grid dos Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoriasArray.map((categoria) => {
            const IconeTag = categoria.icon;

            return (
              <div 
                key={categoria.slug} 
                className={`${categoria.corFundo} p-6 rounded-2xl flex flex-col transition-transform hover:scale-105 border border-transparent hover:border-slate-200`}
              >
                {/* Ícone */}
                <div className="mb-4">
                  <IconeTag size={32} className={categoria.corIcone} strokeWidth={1.5} />
                </div>

                {/* Textos */}
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  {categoria.nome}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-1">
                  {categoria.desc}
                </p>

                {/* Badge de quantidade */}
                <div className="mb-auto">
                  <span className="inline-block bg-white px-3 py-1 rounded-full text-xs font-semibold text-slate-700 shadow-sm">
                    {categoria.qtde} produtos
                  </span>
                </div>

                {/* Link para a página da categoria */}
                <Link 
                  href={`/categoria/${categoria.slug}`} 
                  className="mt-6 text-red-600 font-medium flex items-center hover:text-red-700 transition-colors"
                >
                  Explorar <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}