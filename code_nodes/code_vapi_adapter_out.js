// Code node for: dtx_voice (Node 4 — our agent's reply -> Vapi's expected shape)
//
// Vapi's Custom LLM expects an OpenAI chat/completions response:
//   { id, object: 'chat.completion', created, model, choices: [{...}] }
// We wrap our agent's `reply` text in that envelope.

const agentResponse = $input.first().json;

// dtx_main responds with { reply, session_id }. Fall back gracefully.
const reply = agentResponse.reply
           || agentResponse.output
           || agentResponse.message
           || "I'm sorry, I had trouble with that. Could you say it again?";

return [{
  json: {
    id:      'chatcmpl-' + Date.now(),
    object:  'chat.completion',
    created: Math.floor(Date.now() / 1000),
    model:   'dtx-realty-agent',
    choices: [{
      index: 0,
      message: {
        role:    'assistant',
        content: reply,
      },
      finish_reason: 'stop',
    }],
  },
}];
