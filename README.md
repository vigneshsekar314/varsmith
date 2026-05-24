# Varsmith

[![CI/CD](https://github.com/vigneshsekar314/varsmith/actions/workflows/ci-cd.yml/badge.svg?branch=main)](https://github.com/vigneshsekar314/varsmith/actions/workflows/ci-cd.yml)

Varsmith is a specialized tool designed to help developers craft meaningful and consistent variable names. It leverages structured naming patterns—Prefixes, Actions, and Context—to generate idiomatic names for your code.

This project is built on the principles and naming conventions established in the [naming-cheatsheet](https://github.com/kettanaito/naming-cheatsheet).

## 🚀 Features

- **Context-Aware Generation**: Combine prefixes (like `is`, `min`, `raw`), actions (`get`, `set`, `handle`), and context words to build descriptive names.
- **Naming Conventions**: Automatically format results into `camelCase`, `PascalCase`, `snake_case`, or `kebab-case`.
- **Curated Word Lists**: Access a library of common naming patterns organized by category (Data, Mutation, UI Lifecycle, Events, etc.).
- **Interactive Sidebar**: Easily "pick" words from categorized lists to refine your naming criteria.
- **Constraints**: Control the length of generated variables and the total number of suggestions.

## 🛠️ Tech Stack

- **Framework**: [SolidJS](https://www.solidjs.com/) (Signals + Accessors for reactive state)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Package Manager**: [pnpm](https://pnpm.io/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [pnpm](https://pnpm.io/installation)

### Installation

```bash
# Clone the repository
git clone https://github.com/vigneshsekar314/varsmith.git

# Navigate to the project directory
cd varsmith

# Install dependencies
pnpm install
```

### Development

Run the development server with HMR:

```bash
pnpm dev
```

### Build

Create an optimized production build:

```bash
pnpm build
```

## 🤝 Contributing

We welcome contributions from the open source community! 

### Project Architecture
Varsmith follows a **Form/Presenter** split:
- **`CriteriaForm.tsx`**: Handles business logic, state management (Signals), and event handlers.
- **`CriteriaPresenter.tsx`**: Handles the JSX view and styling.

When adding new features or components, please maintain this separation and ensure props are accessed via accessor calls in presenters to preserve SolidJS reactivity.

For more details, see [CONTRIBUTING.md](./CONTRIBUTING.md) and our [Security Policy](./SECURITY.md).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Inspired by the [naming-cheatsheet](https://github.com/kettanaito/naming-cheatsheet) by @kettanaito.*
