# Contributing to Varsmith
Thanks for taking the time to contribute.

## Project Setup

### Prerequisites
- Node.js (LTS recommended)
- pnpm
  
### Install
```bash
pnpm install
```

### Run Locally
```bash
pnpm dev
```

### Build
```bash
pnpm build
```

### Preview Production Build
```bash
pnpm serve
```

## Branching and Pull Requests
- Create a feature branch from `main`.
- Keep PRs focused and small when possible.
- Include a clear description of what changed and why.
- Ensure CI is green (`pnpm build` runs in GitHub Actions on PRs).
  
## Code Style and Conventions
This project uses SolidJS + Vite + Tailwind.

### SolidJS Reactivity
- In presenters, access props via accessor calls (e.g., `props.varLength()`) to preserve Solid's reactive tracking.
  
### Form/Presenter Pattern
- `CriteriaForm.tsx` owns state and signals.
- `CriteriaPresenter.tsx` owns JSX rendering.
## Deployments
- `main` deploys automatically to GitHub Pages via the `CI/CD` workflow.
- For project pages, the site is served under `/<repo>/` (e.g., `/varsmith/`).
  
## Reporting Issues
When filing an issue, include:
- What you expected to happen
- What actually happened
- Steps to reproduce
- Screenshots/logs if relevant

## License
By contributing, you agree that your contributions will be licensed under the MIT License.
