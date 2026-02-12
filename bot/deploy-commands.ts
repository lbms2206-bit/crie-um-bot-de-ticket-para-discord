import { REST, Routes, SlashCommandBuilder } from "discord.js";
import dotenv from "dotenv";

dotenv.config();

const commands = [
  new SlashCommandBuilder()
    .setName("setup")
    .setDescription("Configura o painel de tickets no canal atual")
    .setDefaultMemberPermissions(0x8), // Administrator

  new SlashCommandBuilder()
    .setName("ticket-stats")
    .setDescription("Mostra estatísticas dos tickets")
    .setDefaultMemberPermissions(0x20), // Manage Server
].map((command) => command.toJSON());

const rest = new REST({ version: "10" }).setToken(
  process.env.DISCORD_TOKEN!
);

(async () => {
  try {
    console.log("🔄 Registrando comandos slash...");

    const data = await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID!),
      { body: commands }
    );

    console.log(`✅ ${(data as any).length} comandos registrados com sucesso!`);
  } catch (error) {
    console.error("❌ Erro ao registrar comandos:", error);
  }
})();
