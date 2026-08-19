import type { Locale } from "@/lib/data";

type ProjectCopy = { blurb: string; description: string };

type Translation = {
  metaTitle: string;
  metaDescription: string;
  role: string;
  tagline: string;
  aboutSummary: string;
  contactSubtitle: string;
  projects: Record<string, ProjectCopy>;
};

export const translations: Record<Locale, Translation> = {
  en: {
    metaTitle: "Artem Zaitsev — DevOps Engineer & Developer",
    metaDescription:
      "Infra automation, CI/CD, and container platforms — plus the full-stack apps that run on them.",
    role: "DevOps Engineer & Developer",
    tagline:
      "Infra automation, CI/CD, and container platforms — plus the full-stack apps that run on them.",
    aboutSummary:
      "I like automating infrastructure and building the pipelines that ship everything else — containerized platforms, infra-as-code, and self-hosted tooling that turns tribal infra knowledge into something reproducible. I also build full-stack apps end-to-end when the problem calls for it.",
    contactSubtitle:
      "Pick a target — got a project, an opportunity, or just want to say hi?",
    projects: {
      "vcf-phylo-platform": {
        blurb:
          "A Dockerized orchestration platform for phylogenetic analysis pipelines.",
        description:
          "A short-lived orchestrator container spins up per job, pulls tool images from a local Docker registry, and runs IQ-TREE, MrBayes and FastReer in parallel before writing results to a shared volume. FastAPI backend for job management, Python Shiny frontend, full Docker Compose deployment with an optional Grafana log dashboard.",
      },
      "n8n-ollama-wiki-agent": {
        blurb:
          "A self-hosted RAG knowledge assistant, provisioned with Ansible and Terraform.",
        description:
          "An agent that answers infrastructure questions from a corporate wiki instead of tribal knowledge — n8n orchestrates a local LLM through Ollama, draws from a Wiki.js knowledge base, and cites its sources. Current status: provisioned with Ansible and Terraform — no Kubernetes, Helm, or Molecule yet.",
      },
      typecrab: {
        blurb: "A minimalistic, customizable typing test written in Rust.",
        description:
          "A lightweight typing test inspired by Monkeytype, built in Rust with a modular core shared between a terminal UI and a web UI. I built the web frontend and part of the core module. Supports multiple languages, color schemes, and practice modes.",
      },
      slash: {
        blurb: "A cross-platform messaging app, built with a collaborator.",
        description:
          "A messaging app with an Expo/React Native mobile client and a Bun-powered backend. I worked across both the frontend and backend, building it together with a collaborator.",
      },
    },
  },
  ru: {
    metaTitle: "Артём Зайцев — DevOps-инженер и разработчик",
    metaDescription:
      "Автоматизация инфраструктуры, CI/CD и контейнерные платформы — а также full-stack приложения, которые на них работают.",
    role: "DevOps-инженер и разработчик",
    tagline:
      "Автоматизация инфраструктуры, CI/CD и контейнерные платформы — а также full-stack приложения, которые на них работают.",
    aboutSummary:
      "Мне нравится автоматизировать инфраструктуру и строить пайплайны, которые доставляют всё остальное — контейнеризированные платформы, infrastructure-as-code и self-hosted инструменты, превращающие разрозненные знания об инфраструктуре в нечто воспроизводимое. Также я делаю full-stack приложения от и до, когда задача этого требует.",
    contactSubtitle:
      "Выберите target — есть проект, предложение или просто хотите поздороваться?",
    projects: {
      "vcf-phylo-platform": {
        blurb:
          "Платформа для оркестрации пайплайнов филогенетического анализа на Docker.",
        description:
          "Недолговечный контейнер-оркестратор поднимается под каждую задачу, забирает образы инструментов из локального Docker registry и параллельно запускает IQ-TREE, MrBayes и FastReer, записывая результаты в общий volume. Бэкенд на FastAPI управляет задачами, фронтенд — на Python Shiny, полное развёртывание через Docker Compose с опциональным дашбордом логов в Grafana.",
      },
      "n8n-ollama-wiki-agent": {
        blurb:
          "Self-hosted RAG-ассистент базы знаний, развёрнутый через Ansible и Terraform.",
        description:
          "Агент, отвечающий на вопросы об инфраструктуре на основе корпоративной wiki, а не устных знаний — n8n оркестрирует локальную LLM через Ollama, берёт знания из базы Wiki.js и указывает источники. Текущий статус: развёрнуто через Ansible и Terraform — без Kubernetes, Helm и Molecule.",
      },
      typecrab: {
        blurb: "Минималистичный, настраиваемый тест скорости печати на Rust.",
        description:
          "Лёгкий тест скорости печати в духе Monkeytype, написанный на Rust с модульным ядром, общим для терминального и веб-интерфейса. Я делал веб-фронтенд и часть ядра. Поддерживает несколько языков, цветовые схемы и режимы тренировки.",
      },
      slash: {
        blurb: "Кроссплатформенный мессенджер, сделанный вместе с напарником.",
        description:
          "Мессенджер с мобильным клиентом на Expo/React Native и бэкендом на Bun. Я занимался и фронтендом, и бэкендом, разрабатывая проект вместе с напарником.",
      },
    },
  },
};
