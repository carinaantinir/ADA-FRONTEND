export interface Repository {
  label: string
  url: string
}

export interface Project {
  id: number
  title: string
  category: string
  description: string
  technologies: string[]
  image: string
  repositories: Repository[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Miela Stock',
    category: 'Full Stack Application',
    description:
      'Sistema integral de gestión de inventarios con autenticación JWT, control de acceso basado en roles y operaciones CRUD.',
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
      'Tailwind CSS',
    ],
    image: 'projects/miela.jpg',
    repositories: [
      {
        label: 'Frontend',
        url: 'https://github.com/carinaantinir/miela_stock_frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/carinaantinir/miela_stock_backend',
      },
    ],
  },
  {
    id: 2,
    title: 'Book API',
    category: 'Backend Development',
    description:
      'Proyecto integrador de desarrollo Backend para la gestión de libros mediante una API.',
    technologies: ['JavaScript', 'API REST'],
    image: 'projects/books.jpg',
    repositories: [
      {
        label: 'Backend',
        url: 'https://github.com/carinaantinir/book-api',
      },
    ],
  },
  {
    id: 3,
    title: 'Todo List V2',
    category: 'Frontend Development',
    description:
      'Aplicación interactiva para la organización y gestión de tareas.',
    technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
    image: 'projects/todo.jpg',
    repositories: [
      {
        label: 'Código fuente',
        url: 'https://github.com/carinaantinir/TodoList',
      },
    ],
  },
  {
    id: 4,
    title: 'Programación UTN',
    category: 'Software Development',
    description:
      'Proyectos y ejercicios de programación, lógica computacional y resolución de problemas.',
    technologies: ['Python', 'Algoritmos'],
    image: 'projects/inventario.jpg',
    repositories: [
      {
        label: 'Código fuente',
        url: 'https://github.com/carinaantinir/UTN-TUPaD-Programacion1',
      },
    ],
  },
  {
    id: 5,
    title: 'Sistema de Gestión de Biblioteca',
    category: 'JavaScript Development',
    description:
      'Sistema de gestión bibliotecaria desarrollado como proyecto integrador de JavaScript.',
    technologies: ['JavaScript'],
    image: 'projects/biblioteca.jpg',
    repositories: [
      {
        label: 'Código fuente',
        url: 'https://github.com/carinaantinir/SistemaDeGestionDeBiblioteca',
      },
    ],
  },
]
