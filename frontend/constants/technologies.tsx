import { TechDefinition, TechItem } from "./types";


const DEVICON = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

const LUCIDE_ICON = (name: string) =>
  `https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/${name}.svg`;

export const TECH_CATALOG: readonly TechDefinition[] = [
  // Frontend
  {
    name: "React",
    icon: DEVICON("react/react-original.svg"),
    category: "frontend",
    aliases: ["reactjs", "react.js"],
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "Next.js",
    icon: DEVICON("nextjs/nextjs-original.svg"),
    category: "frontend",
    aliases: ["nextjs", "next"],
    invertOnDark: true,
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "TypeScript",
    icon: DEVICON("typescript/typescript-original.svg"),
    category: "frontend",
    aliases: ["ts"],
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "JavaScript",
    icon: DEVICON("javascript/javascript-original.svg"),
    category: "frontend",
    aliases: ["js", "ecmascript"],
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "Vue.js",
    icon: DEVICON("vuejs/vuejs-original.svg"),
    category: "frontend",
    aliases: ["vue", "vuejs"],
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "Nuxt.js",
    icon: DEVICON("nuxtjs/nuxtjs-original.svg"),
    category: "frontend",
    aliases: ["nuxt", "nuxtjs"],
  },
  {
    name: "Angular",
    icon: DEVICON("angularjs/angularjs-original.svg"),
    category: "frontend",
    aliases: ["angularjs"],
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "Svelte",
    icon: DEVICON("svelte/svelte-original.svg"),
    category: "frontend",
    aliases: ["sveltekit"],
    inSearchFilter: true,
  },
  {
    name: "HTML5",
    icon: DEVICON("html5/html5-original.svg"),
    category: "frontend",
    aliases: ["html"],
  },
  {
    name: "CSS3",
    icon: DEVICON("css3/css3-original.svg"),
    category: "frontend",
    aliases: ["css"],
  },
  {
    name: "Tailwind CSS",
    icon: DEVICON("tailwindcss/tailwindcss-original.svg"),
    category: "frontend",
    aliases: ["tailwind", "tailwindcss"],
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "Sass",
    icon: DEVICON("sass/sass-original.svg"),
    category: "frontend",
    aliases: ["scss"],
  },
  {
    name: "Redux",
    icon: DEVICON("redux/redux-original.svg"),
    category: "frontend",
    aliases: ["redux toolkit", "rtk"],
  },
  {
    name: "Vite",
    icon: DEVICON("vitejs/vitejs-original.svg"),
    category: "frontend",
  },
  {
    name: "Webpack",
    icon: DEVICON("webpack/webpack-original.svg"),
    category: "frontend",
  },
  {
    name: "Three.js",
    icon: DEVICON("threejs/threejs-original.svg"),
    category: "frontend",
    aliases: ["threejs", "webgl"],
    invertOnDark: true,
  },
  {
    name: "Zustand",
    icon: LUCIDE_ICON("box"),
    category: "frontend",
    invertOnDark: true,
  },
  {
    name: "React Query",
    icon: LUCIDE_ICON("refresh-cw"),
    category: "frontend",
    aliases: ["tanstack query"],
    invertOnDark: true,
  },

  // Backend
  {
    name: "Node.js",
    icon: DEVICON("nodejs/nodejs-original.svg"),
    category: "backend",
    aliases: ["node", "nodejs"],
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "NestJS",
    icon: DEVICON("nestjs/nestjs-original.svg"),
    category: "backend",
    aliases: ["nest", "nest.js"],
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "Express",
    icon: DEVICON("express/express-original.svg"),
    category: "backend",
    aliases: ["express.js", "expressjs"],
    invertOnDark: true,
  },
  {
    name: "Fastify",
    icon: DEVICON("fastify/fastify-original.svg"),
    category: "backend",
    invertOnDark: true,
  },
  {
    name: "Python",
    icon: DEVICON("python/python-original.svg"),
    category: "backend",
    aliases: ["py"],
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "Django",
    icon: DEVICON("django/django-plain.svg"),
    category: "backend",
    inSearchFilter: true,
  },
  {
    name: "FastAPI",
    icon: DEVICON("fastapi/fastapi-original.svg"),
    category: "backend",
    inSearchFilter: true,
  },
  {
    name: "Flask",
    icon: DEVICON("flask/flask-original.svg"),
    category: "backend",
    invertOnDark: true,
  },
  {
    name: "Java",
    icon: DEVICON("java/java-original.svg"),
    category: "backend",
    inSearchFilter: true,
  },
  {
    name: "Spring",
    icon: DEVICON("spring/spring-original.svg"),
    category: "backend",
    aliases: ["spring framework"],
  },
  {
    name: "Spring Boot",
    icon: DEVICON("spring/spring-original.svg"),
    category: "backend",
    aliases: ["springboot"],
    inSearchFilter: true,
  },
  {
    name: "Go",
    icon: DEVICON("go/go-original.svg"),
    category: "backend",
    aliases: ["golang"],
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "PHP",
    icon: DEVICON("php/php-original.svg"),
    category: "backend",
  },
  {
    name: "Laravel",
    icon: DEVICON("laravel/laravel-original.svg"),
    category: "backend",
  },
  {
    name: "Symfony",
    icon: DEVICON("symfony/symfony-original.svg"),
    category: "backend",
    invertOnDark: true,
  },
  {
    name: "Ruby",
    icon: DEVICON("ruby/ruby-original.svg"),
    category: "backend",
  },
  {
    name: "Ruby on Rails",
    icon: DEVICON("rails/rails-plain.svg"),
    category: "backend",
    aliases: ["rails", "ror"],
  },
  {
    name: "C#",
    icon: DEVICON("csharp/csharp-original.svg"),
    category: "backend",
    aliases: ["csharp"],
    inSearchFilter: true,
  },
  {
    name: ".NET",
    icon: DEVICON("dotnetcore/dotnetcore-original.svg"),
    category: "backend",
    aliases: ["dotnet", "asp.net", "asp.net core"],
  },
  {
    name: "C++",
    icon: DEVICON("cplusplus/cplusplus-original.svg"),
    category: "backend",
    aliases: ["cpp"],
  },
  {
    name: "C",
    icon: DEVICON("c/c-original.svg"),
    category: "backend",
  },
  {
    name: "Rust",
    icon: DEVICON("rust/rust-original.svg"),
    category: "backend",
    invertOnDark: true,
    inSearchFilter: true,
  },
  {
    name: "Elixir",
    icon: DEVICON("elixir/elixir-original.svg"),
    category: "backend",
  },
  {
    name: "Scala",
    icon: DEVICON("scala/scala-original.svg"),
    category: "backend",
  },
  {
    name: "Prisma",
    icon: DEVICON("prisma/prisma-original.svg"),
    category: "backend",
    aliases: ["prisma orm"],
    invertOnDark: true,
  },
  {
    name: "GraphQL",
    icon: DEVICON("graphql/graphql-plain.svg"),
    category: "architecture",
    inSearchFilter: true,
  },
  {
    name: "REST API",
    icon: LUCIDE_ICON("globe"),
    category: "architecture",
    aliases: ["rest", "restful"],
    invertOnDark: true,
  },
  {
    name: "gRPC",
    icon: LUCIDE_ICON("workflow"),
    category: "architecture",
    invertOnDark: true,
  },
  {
    name: "WebSocket",
    icon: LUCIDE_ICON("radio"),
    category: "architecture",
    aliases: ["websockets", "ws", "socket.io"],
    invertOnDark: true,
  },
  {
    name: "Socket.io",
    icon: DEVICON("socketio/socketio-original.svg"),
    category: "architecture",
    invertOnDark: true,
  },

  // Databases & Brokers
  {
    name: "PostgreSQL",
    icon: DEVICON("postgresql/postgresql-original.svg"),
    category: "database",
    aliases: ["postgres", "psql"],
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "MySQL",
    icon: DEVICON("mysql/mysql-original.svg"),
    category: "database",
  },
  {
    name: "MariaDB",
    icon: DEVICON("mariadb/mariadb-original.svg"),
    category: "database",
  },
  {
    name: "MongoDB",
    icon: DEVICON("mongodb/mongodb-original.svg"),
    category: "database",
    aliases: ["mongo"],
    inSearchFilter: true,
  },
  {
    name: "Redis",
    icon: DEVICON("redis/redis-original.svg"),
    category: "database",
    inSearchFilter: true,
  },
  {
    name: "SQLite",
    icon: DEVICON("sqlite/sqlite-original.svg"),
    category: "database",
  },
  {
    name: "Elasticsearch",
    icon: DEVICON("elasticsearch/elasticsearch-original.svg"),
    category: "database",
    aliases: ["elastic"],
  },
  {
    name: "Supabase",
    icon: DEVICON("supabase/supabase-original.svg"),
    category: "database",
  },
  {
    name: "Firebase",
    icon: DEVICON("firebase/firebase-original.svg"),
    category: "database",
  },
  {
    name: "Kafka",
    icon: DEVICON("apachekafka/apachekafka-original.svg"),
    category: "database",
    aliases: ["apache kafka"],
    invertOnDark: true,
  },
  {
    name: "RabbitMQ",
    icon: DEVICON("rabbitmq/rabbitmq-original.svg"),
    category: "database",
  },
  {
    name: "ClickHouse",
    icon: LUCIDE_ICON("database"),
    category: "database",
    invertOnDark: true,
  },

  // DevOps & Cloud
  {
    name: "Docker",
    icon: DEVICON("docker/docker-original.svg"),
    category: "devops",
    isPreset: true,
    inSearchFilter: true,
    inProjectFilter: true,
  },
  {
    name: "Kubernetes",
    icon: DEVICON("kubernetes/kubernetes-original.svg"),
    category: "devops",
    aliases: ["k8s"],
    inSearchFilter: true,
  },
  {
    name: "AWS",
    icon: DEVICON("amazonwebservices/amazonwebservices-original-wordmark.svg"),
    category: "devops",
    aliases: ["amazon web services"],
    inSearchFilter: true,
  },
  {
    name: "Azure",
    icon: DEVICON("azure/azure-original.svg"),
    category: "devops",
  },
  {
    name: "GCP",
    icon: DEVICON("googlecloud/googlecloud-original.svg"),
    category: "devops",
    aliases: ["google cloud"],
  },
  {
    name: "Nginx",
    icon: DEVICON("nginx/nginx-original.svg"),
    category: "devops",
  },
  {
    name: "Linux",
    icon: DEVICON("linux/linux-original.svg"),
    category: "devops",
  },
  {
    name: "Git",
    icon: DEVICON("git/git-original.svg"),
    category: "devops",
  },
  {
    name: "GitHub",
    icon: DEVICON("github/github-original.svg"),
    category: "devops",
    invertOnDark: true,
  },
  {
    name: "GitLab",
    icon: DEVICON("gitlab/gitlab-original.svg"),
    category: "devops",
  },
  {
    name: "Terraform",
    icon: DEVICON("terraform/terraform-original.svg"),
    category: "devops",
  },
  {
    name: "Ansible",
    icon: DEVICON("ansible/ansible-original.svg"),
    category: "devops",
    invertOnDark: true,
  },
  {
    name: "Jenkins",
    icon: DEVICON("jenkins/jenkins-original.svg"),
    category: "devops",
  },
  {
    name: "GitHub Actions",
    icon: DEVICON("githubactions/githubactions-original.svg"),
    category: "devops",
  },
  {
    name: "Prometheus",
    icon: DEVICON("prometheus/prometheus-original.svg"),
    category: "devops",
  },
  {
    name: "Grafana",
    icon: DEVICON("grafana/grafana-original.svg"),
    category: "devops",
  },

  // Mobile
  {
    name: "React Native",
    icon: DEVICON("react/react-original.svg"),
    category: "mobile",
  },
  {
    name: "Flutter",
    icon: DEVICON("flutter/flutter-original.svg"),
    category: "mobile",
  },
  {
    name: "Swift",
    icon: DEVICON("swift/swift-original.svg"),
    category: "mobile",
  },
  {
    name: "Kotlin",
    icon: DEVICON("kotlin/kotlin-original.svg"),
    category: "mobile",
  },
  {
    name: "Dart",
    icon: DEVICON("dart/dart-original.svg"),
    category: "mobile",
  },
  {
    name: "Android",
    icon: DEVICON("android/android-original.svg"),
    category: "mobile",
  },
  {
    name: "iOS",
    icon: DEVICON("apple/apple-original.svg"),
    category: "mobile",
    invertOnDark: true,
  },

  // Testing & QA
  {
    name: "Jest",
    icon: DEVICON("jest/jest-plain.svg"),
    category: "testing",
  },
  {
    name: "Vitest",
    icon: DEVICON("vitest/vitest-original.svg"),
    category: "testing",
  },
  {
    name: "Playwright",
    icon: DEVICON("playwright/playwright-original.svg"),
    category: "testing",
  },
  {
    name: "Cypress",
    icon: DEVICON("cypressio/cypressio-original.svg"),
    category: "testing",
    invertOnDark: true,
  },
  {
    name: "Selenium",
    icon: DEVICON("selenium/selenium-original.svg"),
    category: "testing",
  },
  {
    name: "Postman",
    icon: DEVICON("postman/postman-original.svg"),
    category: "testing",
  },
  {
    name: "Swagger",
    icon: DEVICON("swagger/swagger-original.svg"),
    category: "testing",
    aliases: ["openapi"],
  },

  // AI / ML & Data
  {
    name: "PyTorch",
    icon: DEVICON("pytorch/pytorch-original.svg"),
    category: "ai",
  },
  {
    name: "TensorFlow",
    icon: DEVICON("tensorflow/tensorflow-original.svg"),
    category: "ai",
  },
  {
    name: "Pandas",
    icon: DEVICON("pandas/pandas-original.svg"),
    category: "ai",
    invertOnDark: true,
  },
  {
    name: "NumPy",
    icon: DEVICON("numpy/numpy-original.svg"),
    category: "ai",
  },
  {
    name: "OpenCV",
    icon: DEVICON("opencv/opencv-original.svg"),
    category: "ai",
  },

  // Design
  {
    name: "Figma",
    icon: DEVICON("figma/figma-original.svg"),
    category: "design",
    inSearchFilter: true,
  },
  {
    name: "Storybook",
    icon: DEVICON("storybook/storybook-original.svg"),
    category: "design",
  },
] as const;

/**
 * 1. Единый глобальный строковый список всех технологий проекта.
 */
export const ALL_TECHNOLOGIES: readonly string[] = TECH_CATALOG.map(
  (item) => item.name,
);

/**
 * 2. Производный список технологий с индивидуальными иконками { name, icon }.
 */
export const TECHNOLOGIES_WITH_ICONS: readonly TechItem[] = TECH_CATALOG.map(
  ({ name, icon }) => ({ name, icon }),
);

/**
 * Быстрые пресеты технологий, производные от единого списка.
 */
export const TECH_STACK_PRESETS: readonly string[] = TECH_CATALOG.filter(
  (item) => item.isPreset,
).map((item) => item.name);

export const SEARCH_TECH_FILTERS: readonly string[] = TECH_CATALOG.filter(
  (item) => item.inSearchFilter,
).map((item) => item.name);

export const PROJECT_TECH_FILTERS: readonly string[] = TECH_CATALOG.filter(
  (item) => item.inProjectFilter,
).map((item) => item.name);

// O(1) словарь поиска по имени и алиасам
const techLookupMap = new Map<string, TechDefinition>();
for (const entry of TECH_CATALOG) {
  techLookupMap.set(entry.name.toLowerCase(), entry);
  if (entry.aliases) {
    for (const alias of entry.aliases) {
      techLookupMap.set(alias.toLowerCase(), entry);
    }
  }
}

export const getTechEntry = (name: string): TechDefinition | undefined => {
  const normalized = name.trim().toLowerCase();
  if (!normalized) return undefined;
  return techLookupMap.get(normalized);
};

export const getTechIcon = (name: string): TechItem | undefined => {
  const entry = getTechEntry(name);
  return entry ? { name: entry.name, icon: entry.icon } : undefined;
};

export const getTechIcons = (names: readonly string[]): TechItem[] => {
  const seen = new Set<string>();
  const result: TechItem[] = [];
  for (const name of names) {
    const item = getTechIcon(name);
    if (!item) continue;
    const key = item.name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
};

export const shouldInvertTechIcon = (name: string): boolean =>
  Boolean(getTechEntry(name)?.invertOnDark);

export const normalizeTechnolgiesList = (
  value: readonly string[] | string | null | undefined,
): string[] => {
  if (!value) return [];
  const rawList = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];

  const seen = new Set<string>();
  const normalized: string[] = [];

  for (const item of rawList) {
    const trimmed = String(item ?? "").trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    normalized.push(trimmed);
  }

  return normalized;
};
