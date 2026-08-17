# SB Eventos — Site institucional

Site premium para a SB Eventos, construído com **React + Vite + Tailwind CSS**, seguindo a identidade visual oficial da marca (logo e paleta de cores fornecidas).

## Como rodar o projeto

Pré-requisito: [Node.js](https://nodejs.org) 18 ou superior instalado.

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo desenvolvimento (com hot reload)
npm run dev

# 3. Gerar a versão de produção (pasta dist/)
npm run build

# 4. Pré-visualizar a versão de produção localmente
npm run preview
```

O site abre em `http://localhost:5173` no modo desenvolvimento.

## Estrutura do projeto

```
src/
├── assets/              → logo em alta resolução (fundo transparente)
├── components/          → um componente por seção do site
├── data/
│   └── content.js       → TODOS os textos, imagens e links do site
├── lib/
│   └── whatsapp.js      → helper para o link do WhatsApp
├── index.css            → cores, fontes e estilos globais (design tokens)
└── App.jsx               → monta as seções na ordem em que aparecem
```

## Como editar o conteúdo

**Você não precisa mexer nos componentes.** Praticamente todo texto, imagem e
link do site está centralizado em `src/data/content.js`. Abra esse arquivo e
edite:

- `site.whatsappNumero` — número de WhatsApp (formato `55DDDNUMERO`, sem espaços/traços)
- `site.whatsappMensagem` — mensagem pré-configurada do botão de WhatsApp
- `site.instagram`, `site.email`, `site.telefone`, `site.endereco`
- `hero` — imagem, headline e subtítulo da primeira tela
- `sobre` — texto e imagem da seção "Sobre"
- `experiencias.itens` — os 4 tipos de evento (nome, descrição, imagem)
- `servicos.itens` — os serviços oferecidos (nome, descrição, imagem)
- `galeria` — lista de URLs de imagens da galeria (adicione ou remova livremente)
- `diferenciais.itens` — as frases de diferenciais
- `depoimentos` — depoimentos de clientes
- `instagramSection.imagens` — miniaturas da seção do Instagram

## Como substituir as imagens

Todas as imagens atualmente usadas são fotos de banco (Unsplash), livres de
uso, apenas como referência de composição. Para usar fotos reais da SB
Eventos:

1. Coloque os arquivos de imagem em `src/assets/` (ex: `casamento-01.jpg`)
2. No topo de `src/data/content.js`, importe a imagem:
   ```js
   import casamento01 from "../assets/casamento-01.jpg";
   ```
3. Substitua a URL correspondente pela variável importada, ex:
   ```js
   imagem: casamento01,
   ```

Isso garante que a imagem seja otimizada automaticamente no build.

## Identidade visual

As cores oficiais estão centralizadas em `src/index.css` (bloco `@theme`):

| Cor | Hex | Uso |
|---|---|---|
| Preto | `#231F20` | Textos, fundos escuros de destaque |
| Petróleo | `#1F4A53` | Cor primária — fundos, header, botões |
| Rosa queimado | `#C89F99` | Cor de apoio — pequenos detalhes |
| Dourado | `#9A7848` | CTAs, bordas, elementos decorativos |

A logo original (fornecida por você) está em `src/assets/logo-transparent.png`,
recortada com fundo transparente, sem nenhuma alteração no desenho.

## Deploy

O projeto gera arquivos estáticos padrão (`npm run build` → pasta `dist/`),
compatíveis com qualquer hospedagem: Vercel, Netlify, Cloudflare Pages,
hospedagem compartilhada tradicional, etc.

### Publicando na Vercel a partir do GitHub

1. Suba este projeto para um repositório no GitHub (inclua tudo **exceto**
   `node_modules` e `dist` — já estão no `.gitignore`).
2. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e
   importe o repositório.
3. A Vercel detecta automaticamente que é um projeto **Vite** e já preenche:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

   Esses valores também estão explícitos em `vercel.json`, então o deploy
   funciona mesmo se a detecção automática falhar.
4. Clique em **Deploy**. Em ~1 minuto o site está no ar em uma URL
   `.vercel.app`.
5. (Opcional) Em **Project → Settings → Domains**, adicione o domínio
   definitivo (ex: `sbeventos.com.br`) e siga as instruções de DNS da Vercel.

### Antes de publicar em produção

Edite os seguintes pontos, que hoje usam valores de exemplo:

- `src/data/content.js` → número de WhatsApp, Instagram, e-mail, telefone
- `index.html` → troque `sbeventos.com.br` pela URL real do domínio nas tags
  `canonical`, Open Graph e Twitter Card
- `public/robots.txt` e `public/sitemap.xml` → mesma troca de domínio

Node.js 20.19+ (ou 22+) é necessário — a versão está fixada em `.nvmrc` e em
`engines` no `package.json`, e a Vercel já usa uma versão compatível por
padrão.
