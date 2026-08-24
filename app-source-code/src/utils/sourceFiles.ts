/**
 * sourceFiles.ts
 * Returns a map of relative file path → file content string for all
 * primary source files bundled into the downloadable project ZIP.
 */

export function getAllProjectSourceFiles(): Record<string, string> {
  // Dynamically import source via Vite's ?raw query (resolved at build time)
  // We inline representative project structure files for ZIP bundling.
  const files: Record<string, string> = {
    'package.json': JSON.stringify(
      {
        name: 'agro-x-dbms-lab',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: {
          dev: 'vite --port=3000 --host=0.0.0.0',
          build: 'vite build',
          preview: 'vite preview',
          lint: 'tsc --noEmit',
        },
        dependencies: {
          '@tailwindcss/vite': '^4.1.14',
          '@vitejs/plugin-react': '^5.0.4',
          jspdf: '^4.2.1',
          jszip: '^3.10.1',
          'lucide-react': '^0.546.0',
          motion: '^12.23.24',
          react: '^19.0.1',
          'react-dom': '^19.0.1',
          vite: '^6.2.3',
        },
        devDependencies: {
          '@types/node': '^22.14.0',
          autoprefixer: '^10.4.21',
          tailwindcss: '^4.1.14',
          typescript: '~5.8.2',
        },
      },
      null,
      2
    ),
    'vite.config.ts': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
`,
    'tsconfig.json': JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2020',
          useDefineForClassFields: true,
          lib: ['ES2020', 'DOM', 'DOM.Iterable'],
          module: 'ESNext',
          skipLibCheck: true,
          moduleResolution: 'bundler',
          allowImportingTsExtensions: true,
          isolatedModules: true,
          moduleDetection: 'force',
          noEmit: true,
          jsx: 'react-jsx',
          strict: true,
        },
        include: ['src'],
      },
      null,
      2
    ),
    'index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AGRO-X — Smart Agriculture DBMS Lab Project</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`,
    'src/index.css': `@import "tailwindcss";
`,
    'src/main.tsx': `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
`,
    'HOW_TO_RUN.md': `# AGRO-X DBMS Lab Project — How to Run

## Prerequisites
- Node.js v18+
- npm

## Quick Start
\`\`\`bash
npm install
npm run dev
\`\`\`
Open: http://localhost:3000

## Production Build
\`\`\`bash
npm run build
npm run preview
\`\`\`
`,
  };

  return files;
}
