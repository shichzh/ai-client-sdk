import {defineConfig} from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: './src/index.ts',
      name: 'AIClientSDK',
      fileName: 'ai-client-sdk',
    },
  },
  server: {
    open: '/examples/development-stream.html',
  },
  optimizeDeps: {
    // cssinjs 必须只存在一份运行时实例：antd 内部已引用它。
    // Vite 默认会把 antd 单独预构建成 antd.js（内部 bundled 一份 cssinjs），
    // 又把我们 import 的 @ant-design/cssinjs 预构建成另一个 chunk，
    // 运行时产生两个 StyleContext 对象 —— antd 组件读不到我们 StyleProvider
    // 注入的 container（ShadowRoot），组件样式被错误注入 document.head。
    // 排除预构建，让 cssinjs 走原生 ESM，与 antd 内部共用同一份模块。
    exclude: ['@ant-design/cssinjs'],
  },
});
