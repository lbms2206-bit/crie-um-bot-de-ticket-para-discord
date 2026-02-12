# 🎫 Bot de Tickets para Discord

Bot completo de sistema de tickets para Discord com interface de botões interativos.

## ✨ Funcionalidades

- ✅ Sistema de tickets com botões interativos
- 🔒 Canais privados automáticos para cada ticket
- 👥 Suporte a cargo de equipe personalizado
- 📊 Estatísticas de tickets
- 🎨 Embeds personalizados e interface amigável
- 🔐 Sistema de permissões robusto

## 🚀 Como Configurar

### 1. Criar o Bot no Discord

1. Acesse o [Discord Developer Portal](https://discord.com/developers/applications)
2. Clique em "New Application" e dê um nome ao seu bot
3. Vá em "Bot" no menu lateral
4. Clique em "Add Bot"
5. Copie o **Token** (você vai precisar dele)
6. Em "Privileged Gateway Intents", ative:
   - ✅ Server Members Intent
   - ✅ Message Content Intent

### 2. Obter o Client ID

1. No Discord Developer Portal, vá em "OAuth2" > "General"
2. Copie o **Client ID**

### 3. Convidar o Bot para seu Servidor

Use este link (substitua `SEU_CLIENT_ID` pelo Client ID copiado):

```
https://discord.com/oauth2/authorize?client_id=SEU_CLIENT_ID&permissions=8&scope=bot%20applications.commands
```

### 4. Configurar o Projeto

1. Clone ou baixe este projeto
2. Instale as dependências:
   ```bash
   bun install
   ```

3. Copie o arquivo de exemplo e configure:
   ```bash
   cp .env.example .env
   ```

4. Edite o arquivo `.env` com suas informações:
   ```env
   DISCORD_TOKEN=seu_token_aqui
   CLIENT_ID=seu_client_id_aqui
   TICKET_CATEGORY_ID=  # Opcional: ID da categoria para tickets
   SUPPORT_ROLE_ID=     # Opcional: ID do cargo de suporte
   ```

### 5. Registrar os Comandos

Execute este comando para registrar os comandos slash no Discord:

```bash
bun run bot:deploy
```

Você deve ver: `✅ 2 comandos registrados com sucesso!`

### 6. Iniciar o Bot

```bash
bun run bot
```

Você deve ver:
```
✅ Bot conectado como SeuBot#1234
📊 Servidores: 1
```

## 📖 Como Usar

### Configurar o Painel de Tickets

1. No Discord, use o comando `/setup` em qualquer canal
2. Um painel com botão "Abrir Ticket" será criado

### Abrir um Ticket

1. Clique no botão "🎫 Abrir Ticket"
2. Um canal privado será criado automaticamente
3. Apenas você, a equipe de suporte e o bot terão acesso

### Fechar um Ticket

1. Dentro do canal do ticket, clique em "🔒 Fechar Ticket"
2. O canal será deletado após 5 segundos

### Ver Estatísticas

Use o comando `/ticket-stats` para ver:
- Número de tickets abertos
- Total de tickets criados

## ⚙️ Configurações Opcionais

### Criar uma Categoria para Tickets

1. No Discord, crie uma categoria (ex: "📋 TICKETS")
2. Clique com botão direito > "Copiar ID da Categoria"
3. Cole no `.env` em `TICKET_CATEGORY_ID`

### Configurar Cargo de Suporte

1. Crie um cargo no Discord (ex: "Suporte")
2. Clique com botão direito > "Copiar ID do Cargo"
3. Cole no `.env` em `SUPPORT_ROLE_ID`

Membros com este cargo terão acesso a todos os tickets.

## 🛠️ Comandos Disponíveis

| Comando | Descrição | Permissão |
|---------|-----------|-----------|
| `/setup` | Cria o painel de tickets | Administrador |
| `/ticket-stats` | Mostra estatísticas | Gerenciar Servidor |

## 📝 Scripts do Projeto

```bash
# Iniciar o bot
bun run bot

# Registrar comandos slash
bun run bot:deploy

# Verificar tipos TypeScript
bun typecheck

# Verificar código com ESLint
bun lint
```

## 🔧 Estrutura do Projeto

```
bot/
├── index.ts              # Código principal do bot
└── deploy-commands.ts    # Script para registrar comandos

.env                      # Configurações (não commitar!)
.env.example              # Exemplo de configuração
package.json              # Dependências
```

## 🐛 Solução de Problemas

### Bot não responde aos comandos

- Verifique se os comandos foram registrados com `bun run bot:deploy`
- Aguarde alguns minutos (comandos podem demorar para aparecer)
- Verifique se o bot tem permissões de administrador

### Erro ao criar canal de ticket

- Verifique se o bot tem permissão "Gerenciar Canais"
- Verifique se o bot tem permissão "Gerenciar Permissões"
- Se usar categoria, verifique se o ID está correto

### Token inválido

- Verifique se copiou o token corretamente
- Gere um novo token no Discord Developer Portal
- Certifique-se de que não há espaços no token

## 📦 Dependências

- **discord.js** v14 - Biblioteca para interagir com a API do Discord
- **dotenv** - Gerenciamento de variáveis de ambiente
- **TypeScript** - Tipagem estática

## 🔐 Segurança

- ⚠️ **NUNCA** compartilhe seu token do Discord
- ⚠️ **NUNCA** commite o arquivo `.env` no Git
- ✅ Use `.env.example` como referência
- ✅ O `.gitignore` já está configurado para proteger o `.env`

## 📄 Licença

Este projeto é de código aberto e pode ser usado livremente.

## 🤝 Contribuindo

Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests

## 💡 Ideias para Expansão

- [ ] Sistema de transcrição de tickets
- [ ] Categorias de tickets (suporte, vendas, etc.)
- [ ] Sistema de avaliação após fechamento
- [ ] Painel web para gerenciar tickets
- [ ] Integração com banco de dados
- [ ] Sistema de notificações
- [ ] Comandos de moderação dentro dos tickets

---

Feito com ❤️ para a comunidade Discord
