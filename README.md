# ts-playground

Entorno de experimentación con TypeScript moderno para Node.js.

## Requisitos

- Node.js (versión LTS recomendada)
- npm

## Instalación

```bash
npm install
```

## Scripts

| Comando             | Descripción                                                  |
| ------------------- | ------------------------------------------------------------ |
| `npm run dev`       | Ejecuta `src/index.ts` directamente con `tsx` (sin compilar) |
| `npm run build`     | Compila el proyecto a `dist/` con `tsc`                      |
| `npm start`         | Ejecuta el output compilado desde `dist/`                    |
| `npm run typecheck` | Verifica tipos sin emitir archivos                           |
| `npm run lint`      | Analiza el código con ESLint                                 |
| `npm run format`    | Formatea el código con Prettier                              |

## Configuración destacada

- **TypeScript** con configuración estricta extendida desde `@tsconfig/recommended`, `@tsconfig/node-lts` y `@tsconfig/node-ts`
- **ESLint** con soporte para TypeScript y compatibilidad con Prettier
- **Prettier** para formateo consistente
- `erasableSyntaxOnly` habilitado — compatible con el soporte nativo de TypeScript en Node.js
- `rewriteRelativeImportExtensions` habilitado — permite importar con extensión `.ts` en el código fuente
