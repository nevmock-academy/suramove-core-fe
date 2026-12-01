export const currentUser = {
  name: "Peserta Magang",
  email: "magang@nevmock.id",
  initials: "PM",
}

export const modules = [
  {
    slug: "web-architecture",
    order: 1,
    title: "Web Architecture",
    summary: "Client, server, DNS, dan perjalanan sebuah request.",
    status: "done",
    topics: ["Client–server", "DNS & domain", "Hosting & CDN"],
  },
  {
    slug: "http",
    order: 2,
    title: "HTTP",
    summary: "Method, status code, header, dan cookie.",
    status: "done",
    topics: ["Request & response", "Status code", "Header & cookie"],
  },
  {
    slug: "browser",
    order: 3,
    title: "Browser",
    summary: "Dari HTML mentah sampai piksel di layar.",
    status: "done",
    topics: ["DOM & CSSOM", "Rendering pipeline", "DevTools"],
  },
  {
    slug: "javascript",
    order: 4,
    title: "JavaScript",
    summary: "Bahasa yang menggerakkan web, dari dasar sampai async.",
    status: "in-progress",
    topics: ["Fungsi & scope", "Array & object", "Promise & async/await"],
  },
  {
    slug: "nodejs",
    order: 5,
    title: "Node.js",
    summary: "Menjalankan JavaScript di server.",
    status: "not-started",
    topics: ["Runtime & event loop", "Module", "npm"],
  },
  {
    slug: "express",
    order: 6,
    title: "Express",
    summary: "Membangun REST API pertama.",
    status: "not-started",
    topics: ["Routing", "Middleware", "Error handling"],
  },
  {
    slug: "nextjs",
    order: 7,
    title: "Next.js",
    summary: "Framework React untuk aplikasi web produksi.",
    status: "in-progress",
    topics: ["App Router", "Server & Client Components", "Layout & navigasi"],
  },
]

export const tasks = [
  { id: "T-01", title: "Rangkum alur request HTTP", module: "http", done: true },
  { id: "T-02", title: "Latihan array method", module: "javascript", done: false },
  { id: "T-03", title: "Bangun app shell Next.js", module: "nextjs", done: false },
]

export const statusLabel = {
  done: "Selesai",
  "in-progress": "Berjalan",
  "not-started": "Belum mulai",
}

export function getModules() {
  return modules
}

export function getModule(slug) {
  return modules.find((item) => item.slug === slug)
}
