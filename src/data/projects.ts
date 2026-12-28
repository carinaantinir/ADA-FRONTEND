export interface Project {
    id: number
    title: string
    category: string
    description: string
        technologies: string[]
    image: string
}

export const projects: Project[] = [
    {
    id: 1,
    title: 'Miela Stock',
    category: 'Full Stack Development',
    description: 'Sistema de gestión de productos, clientes y proveedores.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: 'projects/miela.jpg',
    },
    {
    id: 2,
    title: 'Control de Inventario',
    category: 'Software Development',
    description: 'Sistema de gestión y control de stock.',
    technologies: ['Python', 'Lógica de negocio'],
    image: 'projects/inventario.jpg',
    },
    {
    id: 3,
    title: 'Todo List V2',
    category: 'Frontend & UI',
    description: 'Aplicación interactiva de organización de tareas.',
    technologies: ['React', 'Vite', 'Tailwind'],
    image: 'projects/todo.jpg',
  },
  {
    id: 4,
    title: 'Superhero Finder',
    category: 'Frontend Development',
    description: 'Explorador de personajes mediante una API.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'API REST'],
    image: 'projects/superheroes.jpg',
    },
]