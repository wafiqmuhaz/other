import './style.css';

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <div class="container">
    <div class="logo">⚙️</div>
    <h1>Custom App on AfiaCloud</h1>
    <p class="subtitle">
      This custom application was built with Vite and deployed
      to AfiaCloud Hosting. Edit <code>src/main.ts</code> to get started.
    </p>
    <div class="badge">
      <span class="dot"></span>
      Live on AfiaCloud
    </div>
    <div class="tech">
      <span>Vite 5</span>
      <span>TypeScript</span>
      <span>Vanilla</span>
    </div>
  </div>
`;
