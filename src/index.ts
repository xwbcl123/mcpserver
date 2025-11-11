import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
// Light version: Perplexity Search + Pollinations Tools (Image, Text, Audio, Analysis)
import { registerPollinationsImageGenerationTool } from './tools/pollinations/image-generation.js';
import { registerPollinationsImageAnalysisTool } from './tools/pollinations/image-analysis.js';
import { registerPollinationsTextGenerationTool } from './tools/pollinations/text-generation.js';
import { registerPollinationsAudioGenerationTool } from './tools/pollinations/audio-generation.js';
import { registerWebSearchTool } from './tools/web-search/web-search.js';
import { registerAdvancedWebSearchTool } from './tools/web-search/advanced-web-search.js';

const server = new McpServer({
  name: 'Martinmcp工具箱 - 轻量版',
  version: '1.0.0-light',
  capabilities: { resources: {}, tools: {} },
});

// Light version: Pollinations tools + Perplexity Search
registerPollinationsImageGenerationTool(server);
registerPollinationsImageAnalysisTool(server);
registerPollinationsTextGenerationTool(server);
registerPollinationsAudioGenerationTool(server);
registerWebSearchTool(server);
registerAdvancedWebSearchTool(server);

async function main() {
  await server.connect(new StdioServerTransport());
  console.error('Light MCP Server running on stdio - Perplexity Search + Pollinations (Image, Text, Audio, Analysis)');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});