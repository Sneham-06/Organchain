import { apiFetch } from './api';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatResponse {
  content: string;
  source: string;
}

/**
 * Sends a list of chat history messages to the backend API
 * to retrieve a response from the AI assistant.
 */
export async function sendChatMessage(messages: ChatMessage[]): Promise<ChatResponse> {
  return apiFetch<ChatResponse>('/chat', {
    method: 'POST',
    body: JSON.stringify({ messages }),
  });
}
