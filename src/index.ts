import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UwalletUcoinbasePlugin extends BasePlugin {
  readonly name = "wallet-coinbase";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "wallet-coinbase plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-wallet-coinbase",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UwalletUcoinbasePlugin] Initialized");
  }
}

export default UwalletUcoinbasePlugin;
