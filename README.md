# Portfólio Georgia Marli

Este é o repositório do meu site de portfólio pessoal, construído com React, Vite, Tailwind CSS e focado em uma experiência de usuário divertida, acessível e multilíngue (PT/EN).

O objetivo deste site é capturar leads para meus serviços de desenvolvimento de portfólio e estabelecer minha autoridade online como Desenvolvedora Full-Stack.

## ✨ Stack de Tecnologia

* **Framework:** [React](https://react.dev/) (com [Vite](https://vitejs.dev/))
* **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
* **Animações:** [Framer Motion](https://www.framer.com/motion/)
* **Internacionalização (i18n):** [react-i18next](https://react.i18next.com/)
* **Roteamento:** [React Router DOM](https://reactrouter.com/)
* **SEO:** [React Helmet Async](https://github.com/staylor/react-helmet-async)
* **Formulário:** [Formspree](https://formspree.io/)
* **CI/CD:** [GitHub Actions](https://github.com/features/actions)
* **Hospedagem:** Vercel / Netlify

## 🚀 Como Rodar Localmente

Siga os passos abaixo para executar o projeto em sua máquina.

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/portfolio-georgia-marli.git](https://github.com/seu-usuario/portfolio-georgia-marli.git)
    cd portfolio-georgia-marli
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Execute o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

4.  Abra [http://localhost:5173](http://localhost:5173) (ou a porta indicada no terminal) no seu navegador.

### Outros Scripts

* `npm run build`: Gera a build de produção na pasta `dist/`.
* `npm run lint`: Executa o ESLint para verificar erros de código.
* `npm run preview`: Inicia um servidor local para testar a build de produção.

## ⚙️ Configuração Essencial

Antes de fazer o deploy, algumas configurações são necessárias.

### 1. Configuração do Formulário de Contato (Formspree)

Estamos usando o Formspree para gerenciar o formulário de contato sem a necessidade de um back-end.

1.  Crie uma conta gratuita em [Formspree.io](https://formspree.io/).
2.  Crie um "New Form" no seu dashboard.
3.  Você receberá um **Endpoint ID** (ex: `https://formspree.io/f/mqkvqjbe`).
4.  Abra o arquivo `src/components/ContactForm.jsx`.
5.  Substitua o placeholder `SEU-ID-FORM-AQUI` pelo seu ID real:

    ```javascript
    // Em: src/components/ContactForm.jsx
    const formspreeEndpoint = '[https://formspree.io/f/SEU-ID-FORM-AQUI](https://formspree.io/f/SEU-ID-FORM-AQUI)'; 
    // Substitua por:
    const formspreeEndpoint = '[https://formspree.io/f/seu-id-real](https://formspree.io/f/seu-id-real)'; 
    ```

### 2. Variáveis de Ambiente (SEO)

Para o SEO (meta tags `og:url`, etc.) funcionar corretamente, precisamos saber a URL final do site.

1.  Crie um arquivo `.env` na raiz do projeto (ele está no `.gitignore`):
    ```
    touch .env
    ```

2.  Adicione a URL do seu site (quando estiver em produção) neste arquivo:
    ```
    # Em: .env
    VITE_APP_BASE_URL=[https://seusite.com](https://seusite.com)
    ```

## 🌐 Deploy (Vercel / Netlify)

Este projeto está pronto para deploy "zero-config" na Vercel ou Netlify.

### Deploy com Vercel (Recomendado)

1.  Faça o push do seu código para um repositório no GitHub.
2.  Crie uma conta na [Vercel](https://vercel.com/) e conecte seu GitHub.
3.  Importe o repositório do seu portfólio.
4.  A Vercel detectará automaticamente que é um projeto Vite.
5.  Nas configurações do projeto na Vercel, adicione a variável de ambiente:
    * `VITE_APP_BASE_URL` = `https://url-que-a-vercel-te-deu.vercel.app` (ou seu domínio customizado).
6.  Clique em **Deploy**.

### Deploy com Netlify

1.  Faça o push do seu código para um repositório no GitHub.
2.  Crie uma conta na [Netlify](https://www.netlify.com/) e conecte seu GitHub.
3.  Importe o repositório.
4.  As configurações de build devem ser detectadas automaticamente:
    * **Build command:** `npm run build`
    * **Publish directory:** `dist`
5.  Adicione a variável de ambiente em "Site settings" > "Build & deploy" > "Environment":
    * `VITE_APP_BASE_URL` = `https://url-da-netlify.netlify.app`
6.  Clique em **Deploy site**.

## 🎨 Otimização e Estilo

### Imagens (Importante!)

* **Ilustrações:** As ilustrações (estilo Ghibli/Sanrio) devem ser colocadas em `public/assets/images/`. O código espera por `hero-illustration.svg` e `about-illustration.svg`.
* **Otimização:** Converta suas imagens (PNG/JPG) para o formato **WebP** para melhor performance. Ferramentas como [Squoosh](https://squoosh.app/) podem ajudar.
* **OG Image:** Substitua `public/og-image.png` por uma imagem de 1200x630 pixels que represente seu site para compartilhamento em redes sociais.

### Tipografia e Cores

* **Fontes:** Poppins (Títulos) e Inter (Corpo) são importadas em `index.html` via Google Fonts.
* **Cores:** A paleta pastel está definida em `tailwind.config.cjs`.

## ✅ Checklist de Pré-Lançamento

Antes de divulgar seu site para o mundo:

* [ ] **Formulário:** Você configurou seu ID do Formspree em `ContactForm.jsx`?
* [ ] **Teste o Formulário:** Você enviou uma mensagem de teste e a recebeu no seu e-mail?
* [ ] **Variáveis de Ambiente:** Você configurou `VITE_APP_BASE_URL` no Vercel/Netlify?
* [ ] **Textos:** Você revisou todos os textos em `pt.json` e `en.json`?
* [ ] **Links:** Você atualizou os links do GitHub e LinkedIn em `Footer.jsx`?
* [ ] **WhatsApp:** O link do WhatsApp em `Contact.jsx` e `Footer.jsx` está correto?
* [ ] **Imagens:** Você substituiu todas as ilustrações e a `og-image.png`?
* [ ] **Favicon:** Você atualizou o `public/favicon.ico`?
* [ ] **Sitemap:** Você atualizou o `public/sitemap.xml` com sua URL correta?
* [ ] **SEO:** Você testou o site com o [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) (no Chrome DevTools) para verificar performance, acessibilidade e SEO?
* [ ] **Domínio:** Você configurou seu domínio customizado (ex: `georgiamarli.com`) no painel da Vercel/Netlify?
* [ ] **Analytics:** (Opcional) Você adicionou o Google Analytics ou Vercel Analytics?