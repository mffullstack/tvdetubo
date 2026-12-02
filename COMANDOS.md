# 📚 Guia de Comandos - ProjetopadockReact

Documentação completa de todos os comandos necessários para criar, configurar e gerenciar o ambiente de desenvolvimento.

---

## 🚀 Início Rápido

```bash
# Navegar até a pasta do projeto
cd c:\Users\Matheus Fecury\OneDrive\programaçao\projetosgithub\reactprojetopadock

# Iniciar o ambiente
docker-compose up -d

# Acessar a aplicação
# http://localhost:5174
```

---

## 📦 Criando a Imagem Docker

### 1️⃣ Build Manual da Imagem

```bash
# Build da imagem Docker
docker build -t projetopadockreact:latest .

# Build com cache desabilitado (força rebuild completo)
docker build --no-cache -t projetopadockreact:latest .
```

### 2️⃣ Verificar se a Imagem foi Criada

```bash
# Listar todas as imagens
docker images

# Listar apenas a imagem do projeto
docker images | findstr projetopadockreact

# Ver informações detalhadas da imagem
docker inspect projetopadockreact:latest
```

---

## 🐳 Gerenciando Containers com Docker Compose

### ▶️ Iniciando o Container

```bash
# Iniciar em background (modo silencioso)
docker-compose up -d

# Iniciar e mostrar logs no terminal
docker-compose up

# Iniciar com rebuild da imagem
docker-compose up -d --build

# Iniciar reconstruindo sem usar cache
docker-compose up -d --build --no-cache
```

### ⏹️ Parando o Container

```bash
# Parar o container (mantém dados)
docker-compose stop

# Parar e remover o container
docker-compose down

# Parar, remover e limpar volumes
docker-compose down -v

# Parar um serviço específico
docker-compose stop projetopadockreact
```

### 🔄 Reiniciando o Container

```bash
# Reiniciar o container
docker-compose restart

# Reiniciar um serviço específico
docker-compose restart projetopadockreact
```

---

## 📊 Monitorando o Container

### 📋 Verificar Status

```bash
# Ver status de todos os containers
docker-compose ps

# Ver status detalhado (inclui portas)
docker-compose ps --no-trunc

# Ver containers parados
docker ps -a

# Ver apenas containers em execução
docker ps
```

### 📝 Visualizar Logs

```bash
# Ver logs em tempo real
docker-compose logs -f

# Ver logs de um serviço específico
docker-compose logs -f projetopadockreact

# Ver últimas 100 linhas
docker-compose logs --tail=100 projetopadockreact

# Ver logs com timestamp
docker-compose logs -t projetopadockreact

# Parar de visualizar logs
# Pressione: Ctrl + C
```

### 📊 Monitorar Recursos

```bash
# Ver consumo de CPU, memória, etc
docker stats

# Ver stats de um container específico
docker stats projetopadockreact

# Ver stats sem streaming (snapshot)
docker stats --no-stream
```

---

## 🔧 Executando Comandos no Container

### 📦 Gerenciar Dependências

```bash
# Instalar dependências (já faz na inicialização)
docker-compose exec projetopadockreact npm install

# Instalar um pacote específico
docker-compose exec projetopadockreact npm install <nome-do-pacote>

# Instalar como devDependency
docker-compose exec projetopadockreact npm install --save-dev <nome-do-pacote>

# Atualizar um pacote
docker-compose exec projetopadockreact npm update <nome-do-pacote>

# Atualizar todos os pacotes
docker-compose exec projetopadockreact npm update

# Listar pacotes instalados
docker-compose exec projetopadockreact npm list

# Listar apenas top-level
docker-compose exec projetopadockreact npm list --depth=0
```

### 🏗️ Build e Produção

```bash
# Build para produção
docker-compose exec projetopadockreact npm run build

# Preview do build
docker-compose exec projetopadockreact npm run preview

# Lint do código
docker-compose exec projetopadockreact npm run lint

# Lint com fix automático
docker-compose exec projetopadockreact npm run lint -- --fix
```

### 🔐 Segurança

```bash
# Verificar vulnerabilidades
docker-compose exec projetopadockreact npm audit

# Corrigir vulnerabilidades automaticamente
docker-compose exec projetopadockreact npm audit fix

# Corrigir sem atualizar major version
docker-compose exec projetopadockreact npm audit fix --legacy-peer-deps

# Limpar cache do npm
docker-compose exec projetopadockreact npm cache clean --force
```

### 🛠️ Comandos Personalizados

```bash
# Executar qualquer comando dentro do container
docker-compose exec projetopadockreact <comando>

# Exemplos:
docker-compose exec projetopadockreact node --version
docker-compose exec projetopadockreact npm --version
docker-compose exec projetopadockreact pwd
docker-compose exec projetopadockreact ls -la
```

---

## 🌐 Gerenciando Networks Docker

### 📡 Verificar Network

```bash
# Ver todas as networks
docker network ls

# Ver detalhes da network do projeto
docker network inspect projetopadocknet

# Ver containers conectados à network
docker network inspect projetopadocknet | findstr "Name\|IPv4"
```

### 🔗 Conectividade

```bash
# Testar ping com outro container (na network)
docker exec projetopadockreact ping projetopadockapi

# Testar conexão com API
docker exec projetopadockreact curl http://projetopadockapi:3000/api

# Teste de DNS (resolve nomes)
docker exec projetopadockreact nslookup projetopadockapi
```

---

## 🗂️ Limpeza e Manutenção

### 🧹 Limpeza Básica

```bash
# Remover container parado
docker rm projetopadockreact

# Remover imagem
docker rmi projetopadockreact:latest

# Remover imagem forçadamente
docker rmi -f projetopadockreact:latest
```

### 🧹 Limpeza Completa

```bash
# Remover tudo do projeto (container + imagem)
docker-compose down
docker rmi projetopadockreact:latest

# Limpeza profunda (remove dangling images, containers, volumes)
docker system prune

# Limpeza agressiva (remove tudo não utilizado)
docker system prune -a

# Limpeza completa com volumes
docker system prune -a --volumes
```

### 🗑️ Remover Volumes

```bash
# Ver volumes
docker volume ls

# Remover volume específico
docker volume rm <nome-do-volume>

# Remover todos os volumes não utilizados
docker volume prune
```

---

## 🚨 Troubleshooting

### ❌ Container Não Inicia

```bash
# Ver logs de erro
docker-compose logs projetopadockreact

# Tentar iniciar novamente com output
docker-compose up

# Reconstruir do zero
docker-compose down -v
docker rmi projetopadockreact:latest
docker-compose up -d --build
```

### ❌ Porta em Uso

```bash
# Ver qual processo está usando a porta 5174
netstat -ano | findstr :5174

# Matar processo pela porta (Windows)
taskkill /PID <PID> /F

# OU mudar a porta no docker-compose.yml:
# De: "5174:5173"
# Para: "5175:5173"
```

### ❌ npm install Falha

```bash
# Limpar cache
docker-compose exec projetopadockreact npm cache clean --force

# Remover node_modules e package-lock
docker-compose exec projetopadockreact rm -rf node_modules package-lock.json

# Reinstalar
docker-compose exec projetopadockreact npm install

# OU reconstruir container
docker-compose down
docker-compose up -d --build
```

### ❌ Módulos Corrompidos

```bash
# Remover node_modules e reinstalar
docker-compose exec projetopadockreact rm -rf node_modules
docker-compose exec projetopadockreact npm install

# OU via docker
docker-compose down -v
docker-compose up -d --build
```

### ❌ Hot Reload Não Funciona

```bash
# Verificar se arquivo .env tem VITE_HOST correto
# Deve conter: VITE_HOST=0.0.0.0

# Reiniciar o container
docker-compose restart

# Ver logs
docker-compose logs -f projetopadockreact
```

---

## 📋 Fluxo Completo: Recriar o Ambiente do Zero

### Passo 1: Preparação

```bash
# Navegar até a pasta
cd c:\Users\Matheus Fecury\OneDrive\programaçao\projetosgithub\reactprojetopadock

# Verificar status atual
docker ps -a
docker images | findstr projetopadockreact
```

### Passo 2: Limpeza Completa (Opcional)

```bash
# Parar e remover tudo
docker-compose down -v

# Remover imagem
docker rmi projetopadockreact:latest

# Verificar limpeza
docker ps -a
docker images | findstr projetopadockreact
```

### Passo 3: Criar Imagem

```bash
# Build da imagem
docker build -t projetopadockreact:latest .

# Verificar se foi criada
docker images | findstr projetopadockreact
```

### Passo 4: Criar e Iniciar Container

```bash
# Iniciar via docker-compose
docker-compose up -d

# Aguardar ~30 segundos para npm install completar
# Verificar status
docker-compose ps

# Ver logs de inicialização
docker-compose logs projetopadockreact
```

### Passo 5: Verificação

```bash
# Verificar container rodando
docker ps | findstr projetopadockreact

# Verificar network conectada
docker network inspect projetopadocknet

# Testar acesso via curl (opcional)
curl http://localhost:5174

# Acessar no navegador
# http://localhost:5174
```

---

## 📌 Variáveis de Ambiente

### Arquivo: `.env`

```properties
VITE_CLERK_PUBLISHABLE_KEY=pk_test_d2FudGVkLW11c2tyYXQtOTIwLmNsZXJrLmFjY291bnRzLmRldiQ
VITE_API_URL=http://projetopadockapi:3000/api
VITE_APP_NAME=Projeto PadockReact
VITE_HOST=0.0.0.0
```

### Editar Variáveis

```bash
# Editar arquivo local (Windows)
notepad .env

# Recarregar container após mudar
docker-compose restart
```

---

## 🔗 Referências Rápidas

### Portas
- **Local**: `5174` → **Container**: `5173`
- **API**: `http://projetopadockapi:3000/api`

### Caminhos Importantes
- **Código**: `src/`
- **Build**: `dist/`
- **Config**: `vite.config.js`
- **Dependências**: `package.json`

### URLs de Acesso
- **Inicial**: `http://localhost:5174/`
- **Login**: `http://localhost:5174/sign-in`
- **Cadastro**: `http://localhost:5174/sign-up`
- **Dashboard**: `http://localhost:5174/home` (requer login)

---

## 💡 Dicas e Boas Práticas

```bash
# 1. Sempre verificar status antes de fazer mudanças
docker-compose ps

# 2. Ver logs para debug
docker-compose logs -f

# 3. Não esquecer da network (projetopadocknet)
docker network inspect projetopadocknet

# 4. Hot reload ativado - salve em src/ e recarregue
# Não precisa reiniciar o container

# 5. Para parar de ver logs, pressione Ctrl + C

# 6. Mudar de pasta antes de executar comandos
# cd c:\Users\Matheus Fecury\OneDrive\programaçao\projetosgithub\reactprojetopadock

# 7. Verificar permissões em Windows se tiver erro
# Executar PowerShell como Administrador se necessário
```

---

## 📚 Dependências e Versões

```bash
# Ver versões instaladas
docker-compose exec projetopadockreact npm list

# Ver apenas dependências principais
docker-compose exec projetopadockreact npm list --depth=0

# Versões esperadas:
# - React: 19.2.8
# - Vite: 8.2.2
# - React Router: 7.18.4
# - Clerk React: 6.19.6
# - Node.js: 26 (Bookworm)
```

---

## ✅ Checklist de Setup

- [ ] Docker instalado (`docker --version`)
- [ ] Docker Compose instalado (`docker-compose --version`)
- [ ] Pasta do projeto acessível
- [ ] Arquivo `.env` configurado
- [ ] Imagem criada (`docker build`)
- [ ] Container rodando (`docker-compose up -d`)
- [ ] Acessível em `http://localhost:5174`
- [ ] Clerk configurado
- [ ] Network `projetopadocknet` conectada
- [ ] Hot reload funcionando

---

**Última atualização**: 2026-12-01  
**Status**: ✅ Pronto para Desenvolvimento
