import {
  Client,
  GatewayIntentBits,
  Partials,
  Collection,
  Events,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  ChannelType,
  PermissionFlagsBits,
  TextChannel,
  GuildMember,
} from "discord.js";
import dotenv from "dotenv";

dotenv.config();

// Tipos
interface TicketData {
  userId: string;
  channelId: string;
  createdAt: Date;
  closed: boolean;
}

// Cliente Discord
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.Channel, Partials.Message],
});

// Armazenamento de tickets (em produção, use um banco de dados)
const tickets = new Collection<string, TicketData>();

// Evento: Bot pronto
client.once(Events.ClientReady, (c) => {
  console.log(`✅ Bot conectado como ${c.user.tag}`);
  console.log(`📊 Servidores: ${c.guilds.cache.size}`);
});

// Evento: Interações (botões, comandos)
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.guild) return;

  // Comando /setup - Cria o painel de tickets
  if (interaction.isChatInputCommand() && interaction.commandName === "setup") {
    if (
      !interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)
    ) {
      return interaction.reply({
        content: "❌ Você precisa ser administrador para usar este comando!",
        ephemeral: true,
      });
    }

    const embed = new EmbedBuilder()
      .setTitle("🎫 Sistema de Tickets")
      .setDescription(
        "Precisa de ajuda? Clique no botão abaixo para abrir um ticket!\n\n" +
          "**Como funciona:**\n" +
          "• Clique em 'Abrir Ticket'\n" +
          "• Um canal privado será criado para você\n" +
          "• Nossa equipe responderá em breve\n" +
          "• Quando terminar, clique em 'Fechar Ticket'"
      )
      .setColor(0x5865f2)
      .setFooter({ text: "Sistema de Suporte" });

    const button = new ButtonBuilder()
      .setCustomId("create_ticket")
      .setLabel("Abrir Ticket")
      .setEmoji("🎫")
      .setStyle(ButtonStyle.Primary);

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(button);

    await interaction.reply({
      embeds: [embed],
      components: [row],
    });
  }

  // Botão: Criar ticket
  if (interaction.isButton() && interaction.customId === "create_ticket") {
    // Verifica se o usuário já tem um ticket aberto
    const existingTicket = tickets.find(
      (t) => t.userId === interaction.user.id && !t.closed
    );

    if (existingTicket) {
      return interaction.reply({
        content: `❌ Você já tem um ticket aberto: <#${existingTicket.channelId}>`,
        ephemeral: true,
      });
    }

    await interaction.deferReply({ ephemeral: true });

    try {
      // Cria o canal do ticket
      const ticketChannel = await interaction.guild.channels.create({
        name: `ticket-${interaction.user.username}`,
        type: ChannelType.GuildText,
        parent: process.env.TICKET_CATEGORY_ID || undefined,
        permissionOverwrites: [
          {
            id: interaction.guild.id,
            deny: [PermissionFlagsBits.ViewChannel],
          },
          {
            id: interaction.user.id,
            allow: [
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ReadMessageHistory,
            ],
          },
          {
            id: client.user!.id,
            allow: [
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ManageChannels,
            ],
          },
        ],
      });

      // Adiciona permissões para a equipe de suporte (se configurado)
      if (process.env.SUPPORT_ROLE_ID) {
        await ticketChannel.permissionOverwrites.create(
          process.env.SUPPORT_ROLE_ID,
          {
            ViewChannel: true,
            SendMessages: true,
            ReadMessageHistory: true,
          }
        );
      }

      // Salva o ticket
      tickets.set(ticketChannel.id, {
        userId: interaction.user.id,
        channelId: ticketChannel.id,
        createdAt: new Date(),
        closed: false,
      });

      // Mensagem de boas-vindas no ticket
      const welcomeEmbed = new EmbedBuilder()
        .setTitle("🎫 Ticket Criado")
        .setDescription(
          `Olá ${interaction.user}!\n\n` +
            "Obrigado por abrir um ticket. Nossa equipe responderá em breve.\n\n" +
            "**Enquanto isso:**\n" +
            "• Descreva seu problema detalhadamente\n" +
            "• Envie prints se necessário\n" +
            "• Aguarde a resposta da equipe"
        )
        .setColor(0x57f287)
        .setTimestamp();

      const closeButton = new ButtonBuilder()
        .setCustomId("close_ticket")
        .setLabel("Fechar Ticket")
        .setEmoji("🔒")
        .setStyle(ButtonStyle.Danger);

      const closeRow = new ActionRowBuilder<ButtonBuilder>().addComponents(
        closeButton
      );

      await ticketChannel.send({
        content: `${interaction.user}`,
        embeds: [welcomeEmbed],
        components: [closeRow],
      });

      await interaction.editReply({
        content: `✅ Ticket criado! Vá para ${ticketChannel}`,
      });
    } catch (error) {
      console.error("Erro ao criar ticket:", error);
      await interaction.editReply({
        content:
          "❌ Erro ao criar o ticket. Verifique as permissões do bot!",
      });
    }
  }

  // Botão: Fechar ticket
  if (interaction.isButton() && interaction.customId === "close_ticket") {
    const ticket = tickets.get(interaction.channelId);

    if (!ticket) {
      return interaction.reply({
        content: "❌ Este não é um canal de ticket válido!",
        ephemeral: true,
      });
    }

    // Verifica se é o dono do ticket ou staff
    const isOwner = ticket.userId === interaction.user.id;
    const member = interaction.member as GuildMember | null;
    const isStaff =
      interaction.memberPermissions?.has(PermissionFlagsBits.ManageChannels) ||
      (process.env.SUPPORT_ROLE_ID &&
        member?.roles.cache.has(process.env.SUPPORT_ROLE_ID));

    if (!isOwner && !isStaff) {
      return interaction.reply({
        content: "❌ Apenas o dono do ticket ou a equipe pode fechá-lo!",
        ephemeral: true,
      });
    }

    await interaction.reply({
      content: "🔒 Fechando ticket em 5 segundos...",
    });

    // Marca como fechado
    ticket.closed = true;
    tickets.set(interaction.channelId, ticket);

    // Deleta o canal após 5 segundos
    setTimeout(async () => {
      try {
        const channel = interaction.channel as TextChannel;
        await channel.delete();
        tickets.delete(interaction.channelId);
      } catch (error) {
        console.error("Erro ao deletar canal:", error);
      }
    }, 5000);
  }
});

// Comando /ticket-stats - Estatísticas
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "ticket-stats") return;

  if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
    return interaction.reply({
      content: "❌ Você não tem permissão para ver as estatísticas!",
      ephemeral: true,
    });
  }

  const openTickets = tickets.filter((t) => !t.closed).size;
  const totalTickets = tickets.size;

  const embed = new EmbedBuilder()
    .setTitle("📊 Estatísticas de Tickets")
    .addFields(
      { name: "🟢 Tickets Abertos", value: `${openTickets}`, inline: true },
      { name: "📝 Total de Tickets", value: `${totalTickets}`, inline: true }
    )
    .setColor(0x5865f2)
    .setTimestamp();

  await interaction.reply({ embeds: [embed], ephemeral: true });
});

// Login
const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error("❌ Token do Discord não encontrado no .env!");
  process.exit(1);
}

client.login(token);
