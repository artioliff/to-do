# 📝 Artioli To‑Do — Notion Premium Edition

### Lista de tarefas moderna, modular, rápida, com 3 temas (Dark, Light, Creative), PWA, sync entre abas e dashboard inteligente.

---

![Status](https://img.shields.io/badge/status-active-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Tech](https://img.shields.io/badge/stack-HTML5%20%7C%20CSS3%20%7C%20JavaScript-yellow)
![Modules](https://img.shields.io/badge/modular-JS%20Modules-red)
![PWA](https://img.shields.io/badge/PWA-enabled-purple)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

---

## 🚀 Sobre o Projeto

O **Artioli To‑Do — Notion Premium Edition** é uma aplicação de tarefas desenvolvida como parte do portfólio do Artioli.  
Ela simula o comportamento e a experiência visual de apps como:

- Notion  
- Any.do  
- Todoist  
- Linear  

Com foco em:

- Qualidade visual  
- Arquitetura modular  
- Experiência premium  
- Performance  
- Recursos modernos de Front-End  

---

# ⭐ Funcionalidades Principais

- ✔ CRUD completo de tarefas  
- ✔ 3 temas dinâmicos (Dark, Light e Creative)  
- ✔ Modal premium  
- ✔ Agrupamento por data  
- ✔ Dashboard de produtividade  
- ✔ Filtros inteligentes  
- ✔ Edição inline estilo Notion  
- ✔ Animações (fade, slide)  
- ✔ Sincronização entre abas (BroadcastChannel)  
- ✔ Funciona offline (PWA)  
- ✔ LocalStorage persistente  
- ✔ Arquitetura modular real  

---

# 📁 Estrutura do Projeto

```
/css
  styles-dark.css
  styles-light.css
  styles-creative.css

/js
  app.js
  animate.js
  edit.js
  filters.js
  modal.js
  pwa.js
  storage.js
  sync.js
  tasks.js
  ui.js

/icons
  icon-192.png
  icon-512.png

index.html
manifest.json
service-worker.js
README.md
```

---

# 🧩 Descrição dos Módulos

| Módulo | Função |
|-------|--------|
| `app.js` | Inicialização do app |
| `tasks.js` | CRUD de tarefas |
| `storage.js` | Gestão do localStorage |
| `filters.js` | Lógica dos filtros |
| `modal.js` | Controle do modal |
| `edit.js` | Edição inline tipo Notion |
| `animate.js` | Animações |
| `ui.js` | Manipulação de DOM |
| `sync.js` | BroadcastChannel |
| `pwa.js` | Registro do Service Worker |

---

# 🌓 Sistema de Temas

Troque temas com:

```js
setTheme("dark")
setTheme("light")
setTheme("creative")
```

E tudo fica salvo no localStorage.

---

# 📲 PWA — Instalação

A aplicação pode ser instalada como app:

### Android:
1. Chrome → “Adicionar à Tela Inicial”

### PC:
1. Chrome/Edge → Botão de instalar

Funciona offline automaticamente.

---

# 🧪 Executar Localmente

```bash
git clone https://github.com/SEU-USUARIO/artioli-todo.git
cd artioli-todo
```

Rodar via servidor:

### Com Live Server:
Clique em **Go Live**

### Com Python:
```bash
python -m http.server 8000
```

Acesse:  
➡ http://localhost:8000/

---

# 👨‍💻 Autor

**Artioli — Front-End Developer**  
Criador de apps premium focados em experiência e performance.

LinkedIn: (adicione seu link)  
Portfólio: (adicione seu link)

---

# 📄 Licença

MIT License — livre para uso e estudo.
