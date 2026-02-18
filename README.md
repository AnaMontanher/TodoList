ToDo List – Projeto React (Rocketseat)

Projeto desenvolvido como prática de React + TypeScript, inspirado nas aulas da Rocketseat, com foco em componentização, reutilização de UI e gerenciamento de estado com hooks customizados.

🚀 Tecnologias utilizadas

⚛️ React

🟦 TypeScript

🎨 TailwindCSS

🎛️ class-variance-authority

⚡ Vite

📌 Funcionalidades

✔️ Criar nova tarefa
✔️ Editar tarefa
✔️ Cancelar edição
✔️ Excluir tarefa
✔️ Marcar tarefa como concluída
✔️ Bloquear criação de múltiplas tarefas simultâneas em modo edição

🧠 Conceitos aplicados

Componentização

Props tipadas com TypeScript

Hooks customizados (useTask, useTasks)

Gerenciamento de estado local com useState

Controle de formulários

Manipulação de eventos

Condicional de renderização

Organização por camadas (components, hooks, models, assets)

📂 Estrutura do Projeto
src/
├── assets/
│ └── icons/
├── componentes/
│ ├── badge
│ ├── button
│ ├── buttonIcon
│ ├── card
│ ├── container
│ ├── icon
│ ├── input-checkbox
│ ├── input-text
│ ├── skeleton
│ └── text
├── core-componentes/
│ ├── footer
│ ├── header
│ ├── main-content
│ ├── task-item
│ ├── tasks-list
│ └── tasks-summary
├── hooks/
│ ├── use-task
│ └── use-tasks
│
├── models/
│ └── task.ts
│
├── pages/
│ ├── task-item.tsx
│ └── tasks-list.tsx
│
└── main.tsx

📸 Preview

Interface simples, minimalista e funcional:

Lista de tarefas em cards

Ícones para editar e excluir

Checkbox para concluir

Campo de texto com foco automático ao criar tarefa

🎯 Objetivo do Projeto

Projeto criado para praticar:

Organização de código em React

Separação de responsabilidades

Reutilização de componentes

Boas práticas com TypeScript

Estrutura escalável para aplicações front-end