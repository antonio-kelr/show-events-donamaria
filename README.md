# Dona Maria - Casa de Festas

![Dona Maria](assets/img/imagem-site.png)

## Sobre o projeto

Este projeto é uma landing page moderna e visualmente impactante para uma casa de festas e eventos, com foco em experiências de música ao vivo, drinks, petiscos e programação de noites temáticas.

A interface foi pensada para transmitir energia, clima de festa e acolhimento, com uma identidade visual em tons quentes, contraste forte e elementos de destaque para reforçar a atmosfera da marca.

Entre os destaques da página estão:

- hero section com visual imersivo e animação suave;
- navegação fixa e responsiva;
- seções para forró, boate, drinks e petiscos;
- banner de programação com destaques dos eventos;
- call-to-action para reserva via WhatsApp;
- layout preparado para celular, tablet e desktop.

A estrutura do conteúdo também sugere um ambiente de entretenimento com proposta familiar, porém vibrante, ideal para noites de diversão e encontros.

## Como rodar o projeto

### 1. Instale as dependências

```bash
npm install
```

### 2. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação ficará disponível em um endereço local do Vite, normalmente:

```bash
http://localhost:5173
```

### 3. Build de produção

```bash
npm run build
```

### 4. Pré-visualização do build

```bash
npm run preview
```

## Tecnologias utilizadas

Este projeto usa uma stack moderna baseada em React e Vite com foco em performance e UI dinâmica:

- React 18
- TypeScript
- Vite
- Tailwind CSS
- GSAP para animações e efeitos de scroll
- Lucide React para ícones
- Supabase JavaScript (presente na infraestrutura do projeto e preparado para integração futura)
- ESLint para qualidade e padronização do código

## Estrutura principal

```bash
src/
  App.tsx
  components/
    Hero.tsx
    Navbar.tsx
    ForroSection.tsx
    BoateSection.tsx
    DrinksSection.tsx
    PetiscosSection.tsx
    ScheduleBanner.tsx
    Footer.tsx
  data/
    content.ts
  hooks/
    useGsap.ts
```

## Observações

O projeto está organizado para facilitar manutenção e expansão. Os textos, preços, drinks e eventos ficam centralizados em arquivos de conteúdo, o que melhora a reutilização e a atualização rápida da página.

Se quiser evoluir o projeto, os próximos passos naturais seriam:

- integrar formulário de reserva real;
- conectar com Supabase para armazenar pedidos e agendamentos;
- adicionar galeria de fotos;
- criar versão administrativa para editar eventos e cardápio.

## Licença

Este projeto foi desenvolvido como exemplo de landing page comercial e pode ser adaptado conforme a necessidade do cliente ou do time de desenvolvimento.
