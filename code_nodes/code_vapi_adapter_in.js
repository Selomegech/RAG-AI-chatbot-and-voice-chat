// Code node for: dtx_voice (Node 2 — Vapi payload -> our agent's input)
//
// Vapi's Custom LLM mode sends OpenAI-compatible chat/completions requests.
// We extract the latest user message and the call ID, hand them to our
// existing agent webhook which already speaks {session_id, message, channel}.
//
// If Vapi changes a field name, log `$input.first().json` in this node and
// adjust references. The overall OpenAI-compatible structure is stable.

const payload = $input.first().json.body || $input.first().json;

// Vapi Custom LLM sends OpenAI chat/completions format:
//   { model, messages: [...], call: {id, ...}, stream, ... }
const messages = payload.messages || [];

// Call ID can live in payload.call.id, payload.callId, or sometimes in
// metadata depending on Vapi config. Use the first one we find.
const callId =
  (payload.call && payload.call.id) ||
  payload.callId ||
  (payload.metadata && payload.metadata.callId) ||
  'unknown';

// Latest user message — walk backwards through messages to find the last
// one with role 'user'. System and assistant messages are ignored here
// because our agent has its own system prompt and its own memory.
let lastUserMessage = '';
for (let i = messages.length - 1; i >= 0; i--) {
  const m = messages[i];
  if (m && m.role === 'user') {
    // Vapi messages typically have `content` as a string.
    lastUserMessage = typeof m.content === 'string'
      ? m.content
      : (m.content && m.content[0] && m.content[0].text) || '';
    break;
  }
}

return [{
  json: {
    session_id: callId,           // call id as session id keeps agent memory aligned
    message:    lastUserMessage,
    channel:    'voice',
  },
}];
