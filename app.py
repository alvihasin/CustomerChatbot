from flask import Flask, request, jsonify, send_from_directory
import os

app = Flask(__name__, static_folder='.', static_url_path='')

@app.get('/')
def index():
    return send_from_directory('.', 'index.html')

@app.post('/api/chat')
def chat():
    data = request.get_json(silent=True) or {}
    message = (data.get('message') or '').strip()

    if not message:
        return jsonify({'reply': 'Please enter a message.'})

    reply = generate_reply(message)
    return jsonify({'reply': reply})


def generate_reply(message: str) -> str:
    text = message.lower()

    if any(word in text for word in ['hello', 'hi', 'hey', 'good morning', 'good evening']):
        return 'Hello! I am your Customer Support assistant. I can help with orders, delivery issues, refunds, returns, payments, and account questions.'

    if any(word in text for word in ['order delay', 'delayed', 'late delivery', 'not arrived', 'delivery delay', 'tracking']):
        return 'I am sorry your order is delayed. Please share your order number so I can guide you through the latest status and next steps. If the package is already very late, we can help escalate it for you.'

    if any(word in text for word in ['damaged', 'broken', 'crushed', 'package damaged', 'item damaged']):
        return 'I am sorry your package arrived damaged. Please do not use the item, keep the packaging, and upload clear photos of the damage so we can start a replacement or refund request quickly.'

    if any(word in text for word in ['wrong package', 'wrong item', 'incorrect item', 'received the wrong']):
        return 'That sounds frustrating. We can help with a quick exchange or refund. Please send your order number and a photo of the item you received so we can verify the mismatch.'

    if any(word in text for word in ['tampered', 'opened', 'seal broken', 'package tampered']):
        return 'Please stop using the item immediately and keep the package as evidence. This should be treated as a priority case, and our support team can help you with a replacement or refund.'

    if any(word in text for word in ['refund', 'return', 'exchange', 'cancel', 'cancellation']):
        return 'I can help with refunds, returns, and exchanges. If you are requesting a return, please share the order number and the reason for the return so I can guide you through the fastest option.'

    if any(word in text for word in ['payment', 'charged', 'billing', 'invoice', 'card', 'money']):
        return 'I am sorry about the billing issue. Please share the amount, the last four digits of the card, and whether the charge is duplicate or unexpected so I can help investigate it.'

    if any(word in text for word in ['login', 'password', 'account', 'email', 'forgot']):
        return 'I can help with account access issues. Please tell me whether you cannot sign in, forgot your password, or need to update your email address.'

    if any(word in text for word in ['service', 'services', 'offer', 'offering']):
        return 'We provide support for orders, delivery issues, returns, payments, account help, and general customer care for modern businesses and shoppers.'

    if any(word in text for word in ['company', 'about', 'who are you']):
        return 'We are a modern AI support platform focused on fast, professional, and friendly customer assistance for businesses and users worldwide.'

    if any(word in text for word in ['contact', 'support', 'help', 'reach']):
        return 'You can contact our support team through the website contact form, email support, or live assistance during business hours.'

    if any(word in text for word in ['price', 'pricing', 'cost', 'plan']):
        return 'Our plans are flexible for startups, growing teams, and enterprises. Contact our team for a tailored pricing quote.'

    if any(word in text for word in ['thank', 'thanks']):
        return 'You are welcome. I am here whenever you need assistance.'

    return 'I understand your concern. Please describe the issue in more detail, such as order delay, damaged item, wrong package, tampered package, refund request, or billing problem, and I will guide you step by step.'


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
