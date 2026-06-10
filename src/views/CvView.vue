<script setup lang="ts">
import {
  profile,
  experiences,
  education,
  coreSkills,
  milestones,
} from '../data/cv'

const navLinks = [
  { label: 'Tentang', href: '#about' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Pendidikan', href: '#education' },
  { label: 'Skill', href: '#skills' },
] as const

const socialLinks = [
  {
    label: 'LinkedIn',
    href: profile.links.linkedin,
    class: 'hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    href: profile.links.github,
    class: 'hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900',
    icon: 'github',
  },
  {
    label: 'dimarhanung.dev',
    href: profile.links.website,
    class: 'hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700',
    icon: 'globe',
  },
] as const
</script>

<template>
  <!-- CV Page: Dimar Hanung -->
  <div class="relative">
    <!-- Sticky navigation -->
    <nav
      aria-label="Navigasi halaman"
      class="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md"
    >
      <div class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          class="truncate text-sm font-semibold tracking-tight text-slate-900 transition hover:text-indigo-600"
        >
          {{ profile.name }}
        </a>
        <div class="flex flex-wrap items-center justify-end gap-1 sm:gap-2">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-indigo-700 sm:px-3 sm:text-sm"
          >
            {{ link.label }}
          </a>
        </div>
      </div>
    </nav>

    <main class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <!-- Hero Section -->
      <header
        id="top"
        class="relative mb-10 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-50/60 via-white to-slate-50"
        />

        <div class="relative flex flex-col items-center gap-8 md:flex-row md:items-start">
          <div class="relative shrink-0">
            <img
              :src="profile.avatar"
              alt="Foto profil Dimar Hanung"
              class="h-28 w-28 rounded-2xl border border-slate-200 object-cover shadow-md sm:h-32 sm:w-32"
            />
            <span
              class="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 ring-4 ring-white"
              title="Tersedia untuk kolaborasi"
            >
              <span class="sr-only">Status: tersedia</span>
            </span>
          </div>

          <div class="min-w-0 flex-1 text-center md:text-left">
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              Curriculum Vitae
            </p>
            <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {{ profile.name }}
            </h1>
            <p class="mt-2 text-lg font-medium text-slate-700 sm:text-xl">
              {{ profile.title }}
            </p>

            <p
              class="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="h-4 w-4 shrink-0 text-indigo-500"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.262-.066l.006-.003.004-.002.018-.009a5.006 5.006 0 0 0 4.347-4.89V4.697a.75.75 0 0 0-1.5 0v10.18a3.506 3.506 0 0 1-3.32 3.494l-.006.002ZM10 11.25a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                  clip-rule="evenodd"
                />
              </svg>
              {{ profile.location }}
            </p>

            <p class="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {{ profile.tagline }}
            </p>
          </div>
        </div>

        <div class="relative mt-8 border-t border-slate-200 pt-6">
          <h2 class="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Hubungi &amp; Kunjungi
          </h2>
          <nav aria-label="Tautan eksternal" class="flex flex-wrap justify-center gap-2 md:justify-start">
            <a
              v-for="link in socialLinks"
              :key="link.label"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              :class="[
                'inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:shadow-md',
                link.class,
              ]"
            >
              <svg
                v-if="link.icon === 'linkedin'"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 4.126 0 2.063 2.063 0 0 1-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                />
              </svg>
              <svg
                v-else-if="link.icon === 'github'"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                />
              </svg>
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-1.5 0a6.5 6.5 0 1 1-11-4.604 2.25 2.25 0 0 0 1.897 3.404H9.5a.75.75 0 0 0 0 1.5h-.957a3.75 3.75 0 0 1-3.008-1.5H5.5a.75.75 0 0 0 0 1.5h.144c.264.89.735 1.676 1.356 2.298A6.476 6.476 0 0 0 10 16.5c1.756 0 3.352-.698 4.525-1.832A6.5 6.5 0 0 0 16.5 10Z"
                  clip-rule="evenodd"
                />
              </svg>
              {{ link.label }}
            </a>
          </nav>
        </div>
      </header>

      <!-- About Me Section -->
      <section id="about" class="mb-10">
        <div class="mb-5 flex items-center gap-3">
          <span class="h-8 w-1 rounded-full bg-indigo-600" aria-hidden="true" />
          <h3 class="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Tentang Saya
          </h3>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p class="mb-4 leading-relaxed text-slate-700">
            Saya sangat passionate tentang <strong>programming</strong> dan mengembangkan
            <em>aplikasi inovatif</em>. Saya senang berkolaborasi, berdiskusi ide, dan
            berbagi pengetahuan dengan developer lain. Perjalanan saya dimulai di
            <u>SMK Telkom Purwokerto</u> dan berkembang menjadi karier yang penuh makna
            dalam membangun sistem nyata yang berdampak bagi ribuan pengguna.
          </p>
          <p class="leading-relaxed text-slate-700">
            Saat ini, saya bekerja sebagai Software Engineer di
            <mark class="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900">Universitas Terbuka</mark>,
            mengembangkan sistem pendaftaran mahasiswa dan mengintegrasikan AI/LLM ke ekosistem
            pembelajaran online berbasis Moodle. Saya juga berkontribusi pada
            <strong>proyek open-source</strong> dan terus mengeksplorasi teknologi baru
            seperti API <sup>OpenAI</sup> dan framework frontend modern. H<sub>2</sub>O
            adalah minuman favorit saya saat coding, <small>jangan lupa minum!</small>
          </p>
        </div>
      </section>

      <!-- Experience Table -->
      <section id="experience" class="mb-10">
        <div class="mb-5 flex items-center gap-3">
          <span class="h-8 w-1 rounded-full bg-indigo-600" aria-hidden="true" />
          <h3 class="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Pengalaman Kerja
          </h3>
        </div>
        <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr class="border-b border-slate-200 bg-slate-50">
                  <th class="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Periode
                  </th>
                  <th class="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Perusahaan
                  </th>
                  <th class="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Posisi
                  </th>
                  <th class="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Deskripsi
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr
                  v-for="exp in experiences"
                  :key="exp.company"
                  class="transition hover:bg-slate-50/80"
                >
                  <td class="whitespace-nowrap px-5 py-4 font-medium text-indigo-700">
                    {{ exp.period }}
                  </td>
                  <td class="px-5 py-4">
                    <strong class="text-slate-900">{{ exp.company }}</strong>
                  </td>
                  <td class="px-5 py-4">
                    <em class="text-slate-700">{{ exp.role }}</em>
                  </td>
                  <td class="px-5 py-4 text-slate-600">
                    {{ exp.description }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Education Table -->
      <section id="education" class="mb-10">
        <div class="mb-5 flex items-center gap-3">
          <span class="h-8 w-1 rounded-full bg-indigo-600" aria-hidden="true" />
          <h3 class="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Pendidikan
          </h3>
        </div>
        <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr class="border-b border-slate-200 bg-slate-50">
                  <th class="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Tahun
                  </th>
                  <th class="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Institusi
                  </th>
                  <th class="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Gelar
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr
                  v-for="edu in education"
                  :key="edu.institution"
                  class="transition hover:bg-slate-50/80"
                >
                  <td class="whitespace-nowrap px-5 py-4 font-medium text-indigo-700">
                    {{ edu.year }}
                  </td>
                  <td class="px-5 py-4">
                    <strong class="text-slate-900">{{ edu.institution }}</strong>
                  </td>
                  <td class="px-5 py-4 text-slate-600">
                    {{ edu.degree }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Skills Section -->
      <section id="skills" class="mb-10 grid gap-6 md:grid-cols-2">
        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div class="mb-5 flex items-center gap-3">
            <span class="h-6 w-1 rounded-full bg-indigo-600" aria-hidden="true" />
            <h3 class="text-lg font-semibold text-slate-900">Skill Utama</h3>
          </div>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="skill in coreSkills"
              :key="skill"
              class="list-none rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-800"
            >
              <strong>{{ skill }}</strong>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div class="mb-5 flex items-center gap-3">
            <span class="h-6 w-1 rounded-full bg-indigo-600" aria-hidden="true" />
            <h3 class="text-lg font-semibold text-slate-900">Pencapaian Karier</h3>
          </div>
          <ol class="space-y-3 pl-5 text-slate-700 marker:font-semibold marker:text-indigo-600">
            <li v-for="milestone in milestones" :key="milestone" class="leading-relaxed">
              {{ milestone }}
            </li>
          </ol>
        </div>
      </section>

      <!-- Footer -->
      <footer class="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-center text-sm text-slate-500 shadow-sm">
        <p>
          &copy; 2026 <strong class="text-slate-700">Dimar Hanung</strong>
          <span class="mx-2 text-slate-300" aria-hidden="true">|</span>
          <a href="#top" class="font-medium text-indigo-600 transition hover:text-indigo-800">
            Kembali ke Atas
          </a>
        </p>
      </footer>
    </main>
  </div>
</template>
