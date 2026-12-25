import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repo = path.resolve(import.meta.dirname, '../..');

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react()],
  // 호스트 CSS 스냅샷과 샘플 fixture를 저장소 루트에서 읽는다
  server: { fs: { allow: [repo] } },
  // 빌드 결과를 어떤 경로에 올려도(예: https://도메인/cms-editor/) 동작하도록 자산 경로를 상대 경로로 만든다
  base: './',
  build: { outDir: 'dist', emptyOutDir: true },
});
