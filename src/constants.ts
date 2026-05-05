import { Article, Product } from './types';

export const ARTICLES: Article[] = [
  {
    id: 'o-que-e-autismo',
    title: 'O que é autismo? Entenda de forma simples',
    excerpt: 'O Transtorno do Espectro Autista (TEA) é uma condição do desenvolvimento que afeta a comunicação e o comportamento.',
    content: `O autismo, ou Transtorno do Espectro Autista (TEA), não é uma doença, mas sim uma condição do neurodesenvolvimento. Imagine que o cérebro de uma pessoa autista funciona com um "sistema operacional" diferente do habitual. 

Isso afeta principalmente três áreas: 
1. **Comunicação**: Dificuldade em expressar desejos ou entender ironias e expressões faciais.
2. **Interação Social**: Desafios em fazer amigos ou manter contato visual.
3. **Comportamento**: Presença de interesses muito específicos ou movimentos repetitivos (como balançar as mãos).

Dizemos que é um "espectro" porque nenhum autista é igual ao outro. Alguns podem precisar de muito apoio para tarefas simples, enquanto outros vivem vidas independentes com poucos ajustes.`,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop',
    category: 'Conhecimento',
    date: '2024-05-10'
  },
  {
    id: 'sinais-de-autismo',
    title: 'Sinais de autismo na criança',
    excerpt: 'Identificar precocemente os sinais pode fazer toda a diferença no desenvolvimento do seu filho.',
    content: `Os sinais podem aparecer logo nos primeiros meses de vida. É importante observar o "tempo" do desenvolvimento da criança. Alguns sinais clássicos incluem:

- **Falta de resposta ao nome**: Aos 12 meses, a criança parece não ouvir quando chamada.
- **Contato visual ausente**: Dificuldade em olhar nos olhos de quem fala.
- **Atraso na fala**: Não balbuciar ou não falar palavras isoladas conforme o esperado para a idade.
- **Brincar diferente**: Alinhar brinquedos em vez de dar a eles uma função (como fazer o carrinho "andar").
- **Hipersensibilidade**: Reagir fortemente a barulhos, luzes ou texturas de roupas.

Lembre-se: ter um desses sinais não significa autismo. O diagnóstico deve ser feito por profissionais.`,
    image: 'https://images.unsplash.com/photo-1510444335490-e3745672c842?q=80&w=2000&auto=format&fit=crop',
    category: 'Diagnóstico',
    date: '2024-05-08'
  },
  {
    id: 'como-identificar-autismo',
    title: 'Como identificar autismo',
    excerpt: 'Um guia prático sobre os primeiros passos para quem suspeita que o filho pode estar no espectro.',
    content: `A identificação do autismo começa com a observação dos pais. Se você sente que "algo é diferente", confie no seu instinto. 

O primeiro passo é levar a criança ao pediatra e relatar suas observações. O médico pode aplicar escalas como o M-CHAT (um questionário simples). Se houver suspeita, o próximo passo é uma avaliação multidisciplinar com:
- Neuropediatra ou Psiquiatra Infantil
- Psicólogo especializado em desenvolvimento
- Fonoaudiólogo
- Terapeuta Ocupacional

O diagnóstico precoce permite que a criança receba as terapias certas na fase em que o cérebro tem mais plasticidade.`,
    image: 'https://images.unsplash.com/photo-1587525287413-5d51950d99ba?q=80&w=2000&auto=format&fit=crop',
    category: 'Diagnóstico',
    date: '2024-05-05'
  },
  {
    id: 'meu-filho-pode-ser-autista',
    title: 'Meu filho pode ser autista, o que fazer?',
    excerpt: 'O primeiro sentimento costuma ser o medo, mas a informação é sua maior aliada neste momento.',
    content: `O susto da suspeita é normal. Muitas mães passam por um período de luto pelo "filho idealizado". No entanto, o diagnóstico é a chave para abrir portas de cuidado.

1. **Busque ajuda profissional**: Não espere o tempo passar.
2. **Estude o tema**: O conhecimento reduz o medo do desconhecido.
3. **Crie uma rede de apoio**: Converse com outras mães. Você não está sozinha.
4. **Respeite o tempo da criança**: Cada pequeno progresso deve ser celebrado.

O autismo não muda quem seu filho é; ele apenas ajuda você a entender como seu filho vê o mundo.`,
    image: 'https://images.unsplash.com/photo-1536640712247-c57564014d3a?q=80&w=2000&auto=format&fit=crop',
    category: 'Apoio',
    date: '2024-05-02'
  },
  {
    id: 'autismo-tem-cura',
    title: 'Autismo tem cura?',
    excerpt: 'Esclarecendo um dos mitos mais comuns sobre o espectro autista.',
    content: `A resposta curta e direta é: **Não, o autismo não tem cura porque não é uma doença.**

Como é uma condição do desenvolvimento cerebral, a pessoa nasce autista e será autista por toda a vida. O que existe são **terapias e intervenções** que ajudam a criança a desenvolver habilidades, reduzir comportamentos desafiadores e ganhar autonomia.

Muitas vezes, com o tratamento adequado, os sintomas tornam-se tão sutis que a pessoa circula socialmente com facilidade, mas sua forma de processar o mundo continua sendo autista. O objetivo nunca deve ser "deixar de ser autista", mas sim ser a melhor versão de si mesmo.`,
    image: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=2000&auto=format&fit=crop',
    category: 'Mitos',
    date: '2024-04-30'
  },
  {
    id: 'como-lidar-com-crise',
    title: 'Como lidar com crise de autismo',
    excerpt: 'Dicas práticas para acalmar seu filho e manter a segurança durante momentos difíceis.',
    content: `Uma crise (meltdown) não é uma birra. É uma sobrecarga sensorial ou emocional que a criança não consegue controlar.

Como agir:
1. **Mantenha a calma**: A criança absorve sua ansiedade.
2. **Garanta a segurança**: Remova objetos perigosos de perto.
3. **Reduza estímulos**: Apague luzes fortes, desligue a TV, peça para as pessoas se afastarem.
4. **Use poucas palavras**: Na crise, o cérebro não processa frases longas. Diga apenas "estou aqui" ou "você está seguro".
5. **Ofereça conforto sensorial**: Se a criança aceitar, um abraço apertado ou um objeto de pelúcia pode ajudar.

Após a crise, dê tempo para ela descansar. É um momento exaustivo para o corpo e a mente.`,
    image: 'https://images.unsplash.com/photo-1484131518428-1b20398f6a9e?q=80&w=2000&auto=format&fit=crop',
    category: 'Dicas Práticas',
    date: '2024-04-28'
  },
  {
    id: 'como-lidar-com-autista',
    title: 'Como lidar com o autista no dia a dia',
    excerpt: 'Pequenas mudanças na rotina e na comunicação que facilitam a convivência harmoniosa.',
    content: `Viver com uma criança autista exige paciência e adaptação. Aqui estão estratégias que funcionam:

- **Rotina é segurança**: Tente manter horários parecidos para comer, dormir e brincar. Use quadros visuais.
- **Antecipe mudanças**: Se vão sair de casa a um lugar novo, explique antes o que vai acontecer.
- **Linguagem clara**: Evite metáforas ou sarcasmo. Seja direto.
- **Valorize os interesses**: Se ele ama dinossauros, use isso para ensinar outras coisas (contar dinossauros, ler sobre eles).
- **Respeite o espaço**: Às vezes, eles precisam de um tempo sozinhos para se autorregular.

O segredo é o amor aliado à técnica e ao respeito à individualidade.`,
    image: 'https://images.unsplash.com/photo-1498192254166-8869c4743224?q=80&w=2000&auto=format&fit=crop',
    category: 'Dia a Dia',
    date: '2024-04-25'
  }
];

export const PRODUCTS: Product[] = [
  // Brinquedos Sensoriais
  {
    id: 'p1',
    name: 'Kit Fidget Toys Sensoriais 20 peças',
    price: 89.90,
    image: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'brinquedos',
    affiliate: 'Amazon'
  },
  {
    id: 'p2',
    name: 'Pop-it Gigante Colorido',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1623939441705-614c5276310a?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'brinquedos',
    affiliate: 'Shopee'
  },
  {
    id: 'p3',
    name: 'Areia Mágica com Forminhas',
    price: 35.90,
    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'brinquedos',
    affiliate: 'Mercado Livre'
  },
  {
    id: 'p4',
    name: 'Spinner Metalizado Luxo',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1495444131238-7013fc918bc3?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'brinquedos',
    affiliate: 'Shopee'
  },
  // Regulação Sensorial
  {
    id: 'p5',
    name: 'Abafador de Ruídos Infantil',
    price: 120.00,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'regulacao',
    affiliate: 'Amazon'
  },
  {
    id: 'p6',
    name: 'Manta Pesada Terapêutica (3kg)',
    price: 350.00,
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'regulacao',
    affiliate: 'Mercado Livre'
  },
  {
    id: 'p7',
    name: 'Balanço Terapêutico Ninho',
    price: 280.00,
    image: 'https://images.unsplash.com/photo-1544078751-58fed2bb3f33?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'regulacao',
    affiliate: 'Amazon'
  },
  {
    id: 'p8',
    name: 'Mordedor de Silicone em Colar',
    price: 19.90,
    image: 'https://images.unsplash.com/photo-1515488487635-f1a9ca8c90b6?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'regulacao',
    affiliate: 'Shopee'
  },
  // Educativos
  {
    id: 'p9',
    name: 'Prancha de Seleção de Formas',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'educativos',
    affiliate: 'Mercado Livre'
  },
  {
    id: 'p10',
    name: 'Alfabeto Móvel em Madeira',
    price: 49.90,
    image: 'https://images.unsplash.com/photo-1560416313-414b33c856a9?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'educativos',
    affiliate: 'Amazon'
  },
  {
    id: 'p11',
    name: 'Livro de Atividades com Velcro',
    price: 78.00,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'educativos',
    affiliate: 'Shopee'
  },
  {
    id: 'p12',
    name: 'Quebra-cabeça de Encaixe Grande',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa82?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'educativos',
    affiliate: 'Magazine Luiza'
  },
  // Vestuário e Acessórios
  {
    id: 'p13',
    name: 'Camiseta de Algodão Sem Costura',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'vestuario',
    affiliate: 'Shopee'
  },
  {
    id: 'p14',
    name: 'Meias com Compressão Suave',
    price: 29.90,
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'vestuario',
    affiliate: 'Amazon'
  },
  {
    id: 'p15',
    name: 'Pulseira de Identificação TEA',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'vestuario',
    affiliate: 'Mercado Livre'
  },
  {
    id: 'p16',
    name: 'Boné com Aba Suave',
    price: 39.00,
    image: 'https://images.unsplash.com/photo-1588850661443-4910019b0b44?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'vestuario',
    affiliate: 'Shopee'
  },
  // Desenvolvimento
  {
    id: 'p17',
    name: 'Fichas de Comunicação Alternativa',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'desenvolvimento',
    affiliate: 'Amazon'
  },
  {
    id: 'p18',
    name: 'Tabela de Incentivo com Ímãs',
    price: 42.00,
    image: 'https://images.unsplash.com/photo-1544377193-33d34875fb95?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'desenvolvimento',
    affiliate: 'Mercado Livre'
  },
  {
    id: 'p19',
    name: 'Kit de Cartas de Expressões',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'desenvolvimento',
    affiliate: 'Shopee'
  },
  {
    id: 'p20',
    name: 'Cronômetro Visual Simples',
    price: 85.00,
    image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=800&auto=format&fit=crop',
    link: '#',
    category: 'desenvolvimento',
    affiliate: 'Amazon'
  }
];
