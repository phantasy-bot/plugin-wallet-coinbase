import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class WalletCoinbasePlugin extends BasePlugin {
  name = "wallet-coinbase";
  version = "2.0.0";
  description = "Coinbase wallet provider plugin for Phantasy.";

  protected displayName = "Wallet Coinbase";
  protected category = "finance";
  protected tags = ["wallet","coinbase","payments","finance"];
  protected permissions = ["internet"];
  protected workspace = "business" as const;
  protected extensionKind = "integration" as const;
  protected adminSurface =   {
    "tabId": "wallet-coinbase",
    "label": "Wallet Coinbase",
    "section": "business",
    "workspace": "business",
    "kind": "generic",
    "keywords": [
      "wallet",
      "coinbase",
      "payments",
      "finance"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default WalletCoinbasePlugin;
