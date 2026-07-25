const chatBody = document.getElementById('chatBody');
const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');

function addMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = `message ${type}`;
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getReply(userText) {
  const text = userText.toLowerCase().trim();

  const urgency = /urgent|immediately|asap|today|now|critical|emergency/.test(text);
  const isComplaint = /angry|frustrated|bad|terrible|worst|disappointed/.test(text);
  const wantsAgent = /agent|human|representative|live person|speak to someone/.test(text);

  if (/hello|hi|hey|good morning|good evening/.test(text)) {
    return 'Hello! I am your Customer Support assistant. I can help with orders, delivery issues, refunds, returns, payments, account access, and other support concerns.';
  }

  if (/order delay|delayed|late delivery|not arrived|delivery delay|shipping delay|tracking|stuck|still not here/.test(text)) {
    return urgency
      ? 'Your order delay sounds urgent. Please share your order number and the expected delivery date so I can help escalate this quickly and guide you to the fastest next step.'
      : 'I am sorry your order is delayed. Please share your order number so I can help check the latest status and guide you through the next steps.';
  }

  if (/damaged|broken|crushed|package damaged|item damaged|arrived broken|arrived damaged/.test(text)) {
    return 'I am sorry your package arrived damaged. Please keep the item and packaging, avoid using it, and upload photos of the damage so we can move forward with a replacement or refund.';
  }

  if (/wrong package|wrong item|incorrect item|received the wrong|different item/.test(text)) {
    return 'That sounds frustrating. We can help with a quick exchange or refund. Please send your order number and a photo of the item you received so we can verify the mismatch.';
  }

  if (/tampered|opened|seal broken|package tampered|box was opened/.test(text)) {
    return 'Please stop using the item immediately and preserve the packaging as evidence. This should be treated as a priority case, and we can help you with a replacement or refund.';
  }

  if (/refund|return|exchange|cancel|cancellation|replace/.test(text)) {
    return 'I can help with refunds, returns, exchanges, and replacements. Please share your order number and the reason for the request so I can guide you to the best option.';
  }

  if (/payment|charged|billing|invoice|card|money|duplicate charge|unexpected charge/.test(text)) {
    return 'I am sorry about the billing issue. Please share the amount, the last four digits of the card, and whether the charge is duplicate or unexpected so I can help investigate it.';
  }

  if (/login|password|account|email|forgot|sign in|sign-in|cannot access/.test(text)) {
    return 'I can help with account access issues. Please tell me whether you cannot sign in, forgot your password, or need to update your email address.';
  }

  if (wantsAgent) {
    return 'I can help you prepare everything for a human support agent. Please share your order number, the issue summary, and the best contact method so I can make the handoff clear.';
  }

  if (isComplaint) {
    return 'I understand your frustration, and I am sorry this happened. Please share the order number and a short description of the problem so I can help you resolve it as quickly as possible.';
  }

  if (/service|services|offer|offering/.test(text)) {
    return 'We provide support for orders, delivery issues, returns, payments, account help, and general customer care for modern businesses and shoppers.';
  }

  if (/company|about|who are you/.test(text)) {
    return 'We are a modern AI support platform focused on fast, professional, and friendly customer assistance for businesses and users worldwide.';
  }

  if (/contact|support|help|reach/.test(text)) {
    return 'You can contact our support team through the website contact form, email support, or live assistance during business hours.';
  }

  if (/price|pricing|cost|plan/.test(text)) {
    return 'Our plans are flexible for startups, growing teams, and enterprises. Contact our team for a tailored pricing quote.';
  }

  if (/thank|thanks/.test(text)) {
    return 'You are welcome. I am here whenever you need assistance.';
  }

  return 'I understand your concern. Please describe the issue in more detail, such as an order delay, damaged item, wrong package, tampered package, refund request, billing problem, or account issue, and I will guide you step by step.';
}

chatForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const value = userInput.value.trim();
  if (!value) return;

  addMessage(value, 'user');
  userInput.value = '';

  const botMessage = document.createElement('div');
  botMessage.className = 'message bot';
  botMessage.textContent = 'Thinking...';
  chatBody.appendChild(botMessage);
  chatBody.scrollTop = chatBody.scrollHeight;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: value })
    });

    const data = await response.json();
    botMessage.textContent = data.reply || getReply(value);
  } catch (error) {
    botMessage.textContent = getReply(value);
  }
});

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    userInput.value = chip.dataset.prompt;
    userInput.focus();
  });
});

addMessage('Hello! I am Customer Support. Ask me anything about your order, delivery, refund, account, or support needs.', 'bot');
