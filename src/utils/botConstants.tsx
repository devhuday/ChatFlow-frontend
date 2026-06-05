import { Meta, Mistral, Gemma, Qwen, OpenAI, Minimax } from '@lobehub/icons';
 
// Modelos de IA disponibles en Together.ai
export const AI_MODELS = [
  { id: 'meta-llama/Meta-Llama-3-8B-Instruct-Lite', name: 'Llama 3 (8B Lite)', provider: 'Meta', logo: <Meta.Avatar size={24} /> },
  { id: 'openai/gpt-oss-20b', name: 'GPT-OSS (20B)', provider: 'OpenAI', logo: <OpenAI.Avatar size={24} /> },
  { id: 'openai/gpt-oss-120b', name: 'GPT-OSS (120B)', provider: 'OpenAI', logo: <OpenAI.Avatar size={24} /> },
  { id: 'mistralai/Mistral-Small-24B-Instruct-2501', name: 'Mistral Small (24B)', provider: 'Mistral AI', logo: <Mistral.Avatar size={24} /> },
  { id: 'google/gemma-4-31B-it', name: 'Gemma 4 (31B)', provider: 'Google', logo: <Gemma.Avatar size={24} /> },
  { id: 'Qwen/Qwen3-235B-A22B-Instruct-2507-tput', name: 'Qwen 3 (235B)', provider: 'Alibaba', logo: <Qwen.Avatar size={24} /> },
  { id: 'MiniMaxAI/MiniMax-M2.7', name: 'MiniMax M2.7B', provider: 'MiniMax AI', logo: <Minimax.Avatar size={24} /> },
];