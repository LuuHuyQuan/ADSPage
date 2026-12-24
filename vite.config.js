import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // cssTarget: iPhone đời cũ không hiểu kiểu viết @media rút gọn mà Vite tự đổi sang.
  build: { manifest: true, assetsInlineLimit: 0, cssTarget: ['chrome90', 'safari15', 'ios15', 'firefox100'] },
  server: {
    watch: { ignored: ['**/data/**'] },
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/data/**'] },
  },
});
