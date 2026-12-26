// Edite este arquivo para acrescentar, remover ou reorganizar menus e submenus.
// Cada item com `children` vira um grupo expansível na barra lateral.
export const navigation = [
  {
    title: 'Comece aqui',
    children: [
      { title: 'Visão geral', path: '/' },
      { title: 'Como usar este material', path: '/guia' },
    ],
  },
  {
    title: 'Fundamentos de Java',
    children: [
      { title: 'Instalação e primeiro programa', path: '/fundamentos/primeiro-programa' },
      { title: 'Variáveis e tipos', path: '/fundamentos/variaveis' },
      { title: 'Operadores', path: '/fundamentos/operadores' },
    ],
  },
  {
    title: 'Controle de fluxo',
    children: [
      { title: 'Condicionais', path: '/fluxo/condicionais' },
      { title: 'Laços de repetição', path: '/fluxo/lacos' },
    ],
  },
  {
    title: 'Programação orientada a objetos',
    children: [
      { title: 'Classes e objetos', path: '/poo/classes-e-objetos' },
      { title: 'Herança e interfaces', path: '/poo/heranca-interfaces' },
    ],
  },
]

// Conteúdo de exemplo. Para criar uma lição, adicione uma entrada com a mesma
// chave usada no path da navegação (sem a barra inicial).
export const lessonContent = {
  'fundamentos/primeiro-programa': {
    title: 'Instalação e primeiro programa',
    description: 'Seu primeiro passo: compilar e executar uma aplicação Java simples.',
    sections: [
      { heading: 'Olá, Java!', text: 'Em Java, o ponto de entrada tradicional de um programa é o método main. A declaração precisa estar dentro de uma classe.' },
    ],
    code: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Olá, mundo!");\n    }\n}`,
  },
  'fundamentos/variaveis': {
    title: 'Variáveis e tipos',
    description: 'Use variáveis para guardar valores e tipos para descrevê-los.',
    sections: [
      { heading: 'Tipos primitivos', text: 'Java oferece tipos como int, double, boolean e char. String é uma classe usada para representar texto.' },
    ],
    code: `int idade = 25;\ndouble altura = 1.72;\nboolean estudante = true;\nString nome = "Ana";`,
  },
}
