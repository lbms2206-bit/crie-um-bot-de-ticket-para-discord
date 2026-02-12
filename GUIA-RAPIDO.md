# 🚀 Guia Rápido - Bot de Tickets

## Configuração em 5 Passos

### 1️⃣ Criar o Bot

1. Acesse: https://discord.com/developers/applications
2. Clique em **"New Application"**
3. Dê um nome e clique em **"Create"**
4. Vá em **"Bot"** no menu lateral
5. Clique em **"Add Bot"** → **"Yes, do it!"**
6. **Copie o Token** (botão "Copy" abaixo do nome do bot)
7. Ative os **Intents**:
   - ✅ Server Members Intent
   - ✅ Message Content Intent
8. Clique em **"Save Changes"**

### 2️⃣ Obter o Client ID

1. Vá em **"OAuth2"** → **"General"**
2. Copie o **Application ID** (Client ID)

### 3️⃣ Adicionar o Bot ao Servidor

1. Vá em **"OAuth2"** → **"URL Generator"**
2. Marque:
   - ✅ `bot`
   - ✅ `applications.commands`
3. Em **Bot Permissions**, marque:
   - ✅ Administrator (ou permissões específicas)
4. Copie a URL gerada no final da página
5. Cole no navegador e adicione o bot ao seu servidor

### 4️⃣ Configurar o Projeto

```bash
# 1. Instalar dependências
bun install

# 2. Criar arquivo de configuração
cp .env.example .env

# 3. Editar o .env com seus dados
# DISCORD_TOKEN=cole_seu_token_aqui
# CLIENT_ID=cole_seu_client_id_aqui
```

### 5️⃣ Iniciar o Bot

```bash
# Registrar comandos (fazer apenas uma vez)
bun run bot:deploy

# Iniciar o bot
bun run bot
```

## 🎯 Como Usar

### No Discord:

1. Digite `/setup` em qualquer canal
2. Um painel de tickets aparecerá
3. Clique em **"Abrir Ticket"** para testar
4. Um canal privado será criado para você!

## ⚙️ Configurações Extras (Opcional)

### Criar Categoria para Tickets

1. Crie uma categoria no Discord (ex: "📋 TICKETS")
2. Clique com botão direito → **"Copiar ID"**
3. Cole no `.env`:
   ```
   TICKET_CATEGORY_ID=id_da_categoria
   ```

### Cargo de Suporte

1. Crie um cargo (ex: "Suporte")
2. Clique com botão direito → **"Copiar ID"**
3. Cole no `.env`:
   ```
   SUPPORT_ROLE_ID=id_do_cargo
   ```

## 🆘 Problemas Comuns

### "Interaction failed"
- Execute `bun run bot:deploy` novamente
- Aguarde 5 minutos e tente novamente

### Bot não cria canais
- Verifique se o bot tem permissão de **Administrador**
- Ou dê as permissões: Gerenciar Canais, Gerenciar Permissões

### Token inválido
- Gere um novo token no Discord Developer Portal
- Copie e cole no `.env` sem espaços

## 📋 Comandos

| Comando | O que faz |
|---------|-----------|
| `/setup` | Cria o painel de tickets |
| `/ticket-stats` | Mostra estatísticas |

## 🎨 Personalização

Edite o arquivo [`bot/index.ts`](bot/index.ts) para:
- Mudar cores dos embeds
- Alterar mensagens
- Adicionar mais funcionalidades

## 📞 Suporte

Dúvidas? Abra uma issue no GitHub ou consulte o [README.md](README.md) completo.

---

✅ **Pronto!** Seu bot de tickets está funcionando!
