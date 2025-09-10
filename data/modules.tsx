import {
    Palette,
    FileText,
    Heart,
    Star,
    Rabbit,
    Grape,
    Shirt,
    Brush,
    Guitar,
    Truck,
    Book
  } from "lucide-react";

export const documentationItems = [
    {
      title: "Como Criar Canvas Interativo",
      description: "Tutorial passo a passo para criar atividades visuais e interativas",
      icon: <Palette className="h-8 w-8" />,
      color: "bg-gradient-to-br from-purple-400 to-pink-400",
      textColor: "text-purple-600",
      path: "tutoriais/canva_interativo.html",
    },
    {
      title: "Ferramentas de Desenho",
      description: "Aprenda a usar as ferramentas básicas de desenho e pintura",
      icon: <FileText className="h-8 w-8" />,
      color: "bg-gradient-to-br from-blue-400 to-cyan-400",
      textColor: "text-blue-600",
      path:"tutoriais/ferramentas-desenho.html",
    },
    {
      title: "Salvando e Compartilhando",
      description: "Como salvar seus trabalhos e compartilhar com outros educadores",
      icon: <Heart className="h-8 w-8" />,
      color: "bg-gradient-to-br from-green-400 to-emerald-400",
      textColor: "text-green-600",
      path:"tutoriais/salvando-e-compartilhando.html",
    },
    {
      title: "Templates Prontos",
      description: "Biblioteca de templates para acelerar a criação de atividades",
      icon: <Star className="h-8 w-8" />,
      color: "bg-gradient-to-br from-yellow-400 to-orange-400",
      textColor: "text-yellow-600",
      path:"tutoriais/templates-prontos.html",
    },
  ];

  export const moduleItems = [
    {
      title: "Quiz sobre Animais",
      description: "Atividades para desenvolver habilidades de detecção de animais",
      icon: <Rabbit className="h-8 w-8" />,
      color: "bg-gradient-to-br from-red-400 to-pink-400",
      textColor: "text-red-600",
      activities: "Quiz",
      path: "modulo_1/quiz_animais.html",
    },
    {
      title: "Quiz sobre Frutas",
      description: "Quiz divertido para incentivar a detecção de Itens",
      icon: <Grape className="h-8 w-8" />,
      color: "bg-gradient-to-br from-indigo-400 to-purple-400",
      textColor: "text-indigo-600",
      activities: "Quiz",
      path: "modulo_1/quiz_frutas.html",
    },
    {
      title: "Quiz sobre Vestuário",
      description: "Atividades para identificar roupas",
      icon: <Shirt className="h-8 w-8" />,
      color: "bg-gradient-to-br from-teal-400 to-green-400",
      textColor: "text-teal-600",
      activities: "Quiz",
      path: "/modulo_1/quiz_roupas.html",
    },
    {
      title: "Quiz sobre Cores",
      description: "Quiz que incentiva a diferenciar cores",
      icon: <Brush className="h-8 w-8" />,
      color: "bg-gradient-to-br from-orange-400 to-red-400",
      textColor: "text-orange-600",
      activities: "Quiz",
      path: "/modulo_1/quiz_cores.html",
    },
    {
      title: "Quiz sobre Instrumentos Musicais",
      description: "Atividades para reconhecimento de Instrumentos Musicais",
      icon: <Guitar className="h-8 w-8" />,
      color: "bg-gradient-to-br from-pink-400 to-rose-400",
      textColor: "text-pink-600",
      activities: "Quiz",
      path: "/modulo_1/quiz_instrumentos.html",
    },
    {
      title: "Quiz sobre identificação de Veiculos",
      description: "Quiz para auxiliar na identificação de veiculos.",
      icon: <Truck className="h-8 w-8" />,
      color: "bg-gradient-to-br from-cyan-400 to-blue-400",
      textColor: "text-cyan-600",
      activities: "Quiz",
      path: "/modulo_1/quiz_veiculos.html",
    },
  ];

  export const comunicativepainel = [
      { // <-- Chave de abertura do objeto
        title: "Painel com vozes das emoções",
        description: "Exercicio Visual para emoções",
        icon: <Heart className="h-8 w-8" />,
        color: "bg-gradient-to-br from-green-400 to-blue-400",
        textColor: "text-black-600",
        activities: "Auditivo",
        path: "/painel_educativo/painel_emocoes.html",
      }, // <-- Chave de fechamento do objeto
      {
        title: "Painel com Aventuras Criativas",
        description: "Exercicio visual para criatividade",
        icon: <Book className="h-8 w-8" />,
        color: "bg-gradient-to-br from-green-400 to-blue-400",
        textColor: "text-black-600",
        activities: "Auditivo",
        path: "/painel_educativo/painel_historia.html",
      }  
];
