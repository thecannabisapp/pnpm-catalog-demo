# pnpm-catalog-demo

A **minimal pnpm workspace monorepo** that demonstrates how to centralise dependency version management using **pnpm workspace catalogs**.

---

## Structure

```
pnpm-catalog-demo/
├── package.json              # Root manifest (no version, private)
├── pnpm-workspace.yaml       # Workspace definition + catalog versions
├── apps/
│   └── web/                  # Next.js app (uses catalog:)
└── packages/
    ├── ui/                   # React UI kit (uses catalog:)
    └── utils/                # Shared utilities (uses catalog:)
```

---

## How the Catalog Works

### 1. Define versions once in `pnpm-workspace.yaml`

```yaml
catalog:
  next: 16.2.4
  react: ^19.2.5
  react-dom: ^19.2.5
  typescript: ^6.0.3
  tailwindcss: ^4.2.3
  # …etc
```

### 2. Reference them in any package with `catalog:`

```json
// apps/web/package.json
{
  "dependencies": {
    "next": "catalog:",
    "react": "catalog:",
    "react-dom": "catalog:"
  }
}
```

pnpm resolves `catalog:` to the exact version declared in `pnpm-workspace.yaml` at install time and writes the concrete version into `pnpm-lock.yaml`.

---

## Catalog Overrides (optional)

Sometimes a package needs a **different** version than the shared default. pnpm supports named catalogs for this:

```yaml
catalogs:
  legacy:
    react: ^18.3.1
    react-dom: ^18.3.1
```

```json
// some-legacy-app/package.json
{
  "dependencies": {
    "react": "catalog:legacy",
    "react-dom": "catalog:legacy"
  }
}
```

---

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Run the Next.js app
pnpm --filter @catalog-demo/web dev

# 3. Build everything
pnpm run build
```

---

## Benefits over traditional monorepos

| Approach | Version source | Update friction | Drift risk |
|----------|---------------|-----------------|------------|
| Hard-coded in every `package.json` | Local | High (N files) | High |
| Root `devDependencies` + `"*"` range | Root | Medium | Medium |
| **`catalog:`** | `pnpm-workspace.yaml` | **Low (1 file)** | **Low** |

---

## Learn more

- [pnpm Catalogs documentation](https://pnpm.io/catalogs)
- [Workspace protocol](https://pnpm.io/workspaces#workspace-protocol-workspace)
