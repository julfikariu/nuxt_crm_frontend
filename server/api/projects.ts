import type { Project } from '~/types'

const projects: Project[] = [
  {
    id: 1,
    name: 'Website Redesign',
    client: 'Acme Corp',
    status: 'active',
    budget: '$12,000',
    deadline: '2024-06-30'
  },
  {
    id: 2,
    name: 'Mobile App Development',
    client: 'Global Tech',
    status: 'pending',
    budget: '$45,000',
    deadline: '2024-08-15'
  },
  {
    id: 3,
    name: 'Cloud Migration',
    client: 'Starlight Inc',
    status: 'completed',
    budget: '$8,500',
    deadline: '2024-05-10'
  },
  {
    id: 4,
    name: 'SEO Optimization',
    client: 'Eco Friendly',
    status: 'on_hold',
    budget: '$2,200',
    deadline: '2024-07-01'
  },
  {
    id: 5,
    name: 'E-commerce Platform',
    client: 'Retail Giants',
    status: 'active',
    budget: '$30,000',
    deadline: '2024-12-20'
  }
]

export default defineEventHandler(async () => {
  return projects
})
