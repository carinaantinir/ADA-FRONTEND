export interface Repository {
  label: string
  labelEn?: string
  url: string
}

export interface Project {
  id: number
  title: string
  titleEn: string
  category: string
  categoryEs: string
  description: string
  descriptionEn: string
  technologies: string[]
  image: string
  repositories: Repository[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Miela Stock',
    titleEn: 'Miela Stock',
    category: 'Full Stack Application',
    categoryEs: 'Aplicación Full Stack',
    description:
      'Sistema integral de gestión de inventarios con autenticación JWT, control de acceso basado en roles y operaciones CRUD.',
    descriptionEn:
      'Comprehensive inventory management system with JWT authentication, role-based access control and CRUD operations.',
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
    titleEn: 'Book API',
    category: 'Backend Development',
    categoryEs: 'Desarrollo Backend',
    description:
      'Proyecto integrador de desarrollo Backend para la gestión de libros mediante una API.',
    descriptionEn:
      'Backend capstone project for managing books through an API.',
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
    titleEn: 'Todo List V2',
    category: 'Frontend Development',
    categoryEs: 'Desarrollo Frontend',
    description:
      'Aplicación interactiva para la organización y gestión de tareas.',
    descriptionEn:
      'Interactive application for organizing and managing tasks.',
    technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
    image: 'projects/todo.jpg',
    repositories: [
      {
        label: 'Código fuente',
        labelEn: 'Source code',
        url: 'https://github.com/carinaantinir/TodoList',
      },
    ],
  },
  {
    id: 4,
    title: 'Programación UTN',
    titleEn: 'UTN Programming',
    category: 'Software Development',
    categoryEs: 'Desarrollo de Software',
    description:
      'Proyectos y ejercicios de programación, lógica computacional y resolución de problemas.',
    descriptionEn:
      'Programming projects and exercises focused on computational logic and problem-solving.',
    technologies: ['Python', 'Algoritmos'],
    image: 'projects/inventario.jpg',
    repositories: [
      {
        label: 'Código fuente',
        labelEn: 'Source code',
        url: 'https://github.com/carinaantinir/UTN-TUPaD-Programacion1',
      },
    ],
  },
  {
    id: 5,
    title: 'Sistema de Gestión de Biblioteca',
    titleEn: 'Library Management System',
    category: 'JavaScript Development',
    categoryEs: 'Desarrollo JavaScript',
    description:
      'Sistema de gestión bibliotecaria desarrollado como proyecto integrador de JavaScript.',
    descriptionEn:
      'Library management system developed as a JavaScript capstone project.',
    technologies: ['JavaScript'],
    image: 'projects/biblioteca.jpg',
    repositories: [
      {
        label: 'Código fuente',
        labelEn: 'Source code',
        url: 'https://github.com/carinaantinir/SistemaDeGestionDeBiblioteca',
      },
    ],
  },
]