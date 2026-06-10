export interface Experience {
  period: string
  company: string
  role: string
  description: string
}

export interface Education {
  year: string
  institution: string
  degree: string
}

export const profile = {
  name: 'Dimar Hanung',
  title: 'Software Engineer',
  tagline:
    'Membangun aplikasi web modern dengan Vue, TypeScript, dan integrasi AI, fokus pada pengalaman pengguna yang jelas dan dapat diandalkan.',
  location: 'Kota Tangerang Selatan, Banten, Indonesia',
  avatar: 'https://github.com/dimar-hanung.png',
  links: {
    website: 'https://dimarhanung.dev',
    linkedin: 'https://linkedin.com/in/dimar-hanung',
    github: 'https://github.com/dimar-hanung',
  },
}

export const experiences: Experience[] = [
  {
    period: 'Agu 2020 - Sekarang',
    company: 'Universitas Terbuka',
    role: 'Software Engineer',
    description:
      'Mengembangkan sistem pendaftaran mahasiswa dan mengintegrasikan AI/LLM ke ekosistem pembelajaran online berbasis Moodle.',
  },
  {
    period: 'Mei 2025 - Des 2025',
    company: 'UNOPS',
    role: 'Technical Consultant',
    description:
      'Perbaikan arsitektur dan kustomisasi visual sistem ujian berbasis Moodle untuk Kementerian Pendidikan Ethiopia.',
  },
]

export const education: Education[] = [
  {
    year: '2026 - Sekarang',
    institution: 'Universitas Siber Asia',
    degree: 'Sarjana',
  },
  {
    year: '2017 - 2020',
    institution: 'SMK Telkom Purwokerto',
    degree: 'SMK, Teknik Komputer dan Jaringan',
  },
]

export const coreSkills = [
  'Vue.js & Nuxt.js',
  'TypeScript',
  'Tailwind CSS',
  'NestJS',
  'PostgreSQL',
  'Git & Azure',
]

export const milestones = [
  'Mencapai SoloLearn Level 11',
  'CodeWars 3 Kyu, 1.400+ honor points',
  '57+ repository publik di GitHub',
  '15+ proyek kerja dan personal yang diselesaikan',
]
