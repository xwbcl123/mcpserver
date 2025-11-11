import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
// Light version: only Perplexity Search + Pollinations Image
import { registerPollinationsImageGenerationTool } from './tools/pollinations/image-generation.js';
import { registerWebSearchTool } from './tools/web-search/web-search.js';
import { registerAdvancedWebSearchTool } from './tools/web-search/advanced-web-search.js';

const server = new McpServer({
  name: 'Martinmcp工具箱 - 轻量版',
  version: '1.0.0-light',
  capabilities: { resources: {}, tools: {} },
});

// Light version: only essential tools
registerPollinationsImageGenerationTool(server);
registerWebSearchTool(server);
registerAdvancedWebSearchTool(server);

async function main() {
  await server.connect(new StdioServerTransport());
  console.error('Light MCP Server running on stdio - Perplexity Search + Pollinations Image');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});