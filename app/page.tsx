"use client";
import { useState } from 'react';
import {
  Menu,
  X,
  Users
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link';
import { documentationItems, moduleItems, comunicativepainel } from '@/data/modules';

export default function APAEHomePage() {
  // Estado para controlar a visibilidade do menu móvel
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 flex items-center justify-center">
                  <img src="logo_apae.png" alt="Logo da APAE" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  APAE Digital
                </h1>
                <p className="text-sm text-gray-600">Educação Inclusiva e Acolhedora</p>
              </div>
            </div>
            
            {/* Navegação para Desktop */}
            <nav className="hidden md:flex space-x-6">
              <a href="#documentacao" className="text-purple-600 hover:text-purple-800 font-medium transition-colors">
                Documentação
              </a>
              <a href="#modulos" className="text-purple-600 hover:text-purple-800 font-medium transition-colors">
                Módulos
              </a>
            </nav>

            {/* Botão do Menu Hamburger para Mobile */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-purple-600">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          {/* Menu Dropdown para Mobile */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4">
              <a href="#documentacao" onClick={() => setIsMenuOpen(false)} className="block py-2 px-4 text-purple-700 hover:bg-purple-50 rounded">
                Documentação
              </a>
              <a href="#modulos" onClick={() => setIsMenuOpen(false)} className="block py-2 px-4 text-purple-700 hover:bg-purple-50 rounded">
                Módulos
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              Bem-vindos ao Mundo da Aprendizagem
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Uma plataforma digital criada com amor para apoiar educadores, famílias e pessoas especiais em sua jornada de aprendizado e desenvolvimento.
            </p>
          </div>
        </div>
      </section>

      {/* Documentação Section */}
      <section id="documentacao" className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              📚 Documentação
            </h3>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Tutoriais completos para criar Canvas interativos e atividades personalizadas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {documentationItems.map((item, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden"
              >
                <CardHeader className={`${item.color} text-white pb-4`}>
                  <div className="flex items-center justify-center mb-3">
                    <div className="p-3 bg-white/20 rounded-full">{item.icon}</div>
                  </div>
                  <CardTitle className="text-center text-white text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <CardDescription className="text-gray-600 text-center mb-4">{item.description}</CardDescription>
                  <Button asChild className={`w-full ${item.textColor} border-current`} variant="outline">
                    <Link href={item.path}>
                      Ver Tutorial
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Módulos Section */}
      <section id="modulos" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Módulo I 
            </h3>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Atividades lúdicas e educativas desenvolvidas especialmente para estimular o desenvolvimento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moduleItems.map((item, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden"
              >
                <CardHeader className={`${item.color} text-white pb-4`}>
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-white/20 rounded-full">{item.icon}</div>
                    <span className="text-sm bg-white/20 px-3 py-1 rounded-full">{item.activities}</span>
                  </div>
                  <CardTitle className="text-white text-lg mt-3">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <CardDescription className="text-gray-600 mb-4">{item.description}</CardDescription>
                  <Button asChild className={`w-full ${item.textColor} border-current`} variant="outline">
                    <Link href={item.path}>
                      Explorar Atividades
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      

      {/* Painel Comunicativo*/}
      <section id="comunicacao" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Painel Comunicativo de Emoções 
            </h3>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Atividades de som que envolvem as ações do dia a dia, entretanto, com o poder de criar uma emoção com um clique!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comunicativepainel.map((item, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden"
              >
                <CardHeader className={`${item.color} text-white pb-4`}>
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-white/20 rounded-full">{item.icon}</div>
                    <span className="text-sm bg-white/20 px-3 py-1 rounded-full">{item.activities}</span>
                  </div>
                  <CardTitle className="text-white text-lg mt-3">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <CardDescription className="text-gray-600 mb-4">{item.description}</CardDescription>
                  <Button asChild className={`w-full ${item.textColor} border-current`} variant="outline">
                    <Link href={item.path}>
                      Explorar Atividades
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 flex items-center justify-center mr-4">
              <img src="logo_apae.png" alt="Logo da APAE" />
            </div>
            <div>
              <h4 className="text-2xl font-bold">APAE Digital</h4>
              <p className="text-purple-100">Educação com amor e inclusão</p>
            </div>
          </div>

          <div className="flex items-center justify-center mb-6 space-x-4">
            <div className="bg-white rounded-full p-1 flex-shrink-0">
              <img src="logo_uemg.png" alt="Logo da UEMG" className="w-12 h-12" />
            </div>
            <div className="text-left">
              <h4 className="font-bold">Apoio:</h4>
              <h4 className="text-lg font-bold">Universidade do Estado de Minas Gerais</h4>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-purple-400">
            <p className="text-purple-200">© 2025 APAE Digital.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}