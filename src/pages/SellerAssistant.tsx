import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User } from 'lucide-react';
import Button from '../components/Button';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: 'assistant',
    content:
      '🌿 Namaste! I am your Vyora Rural AI Assistant. I can help you with pricing strategies, product descriptions, quality standards, packaging tips, and business growth advice. How can I help you today?',
  },
];

const SUGGESTED_QUESTIONS = [
  'How should I price my handmade pottery?',
  'What makes a good product description?',
  'How do I improve my seller rating?',
  'Tips for packaging fragile items?',
];

const getAIResponse = (question: string): string => {
  const q = question.toLowerCase();
  if (q.includes('pric')) {
    return '💰 For pricing your products, consider: (1) Material cost + time spent + 20% profit margin. (2) Check similar products on Vyora to stay competitive. (3) Use our AI Price Estimator in Add Product for data-driven suggestions. Handmade items command premium pricing — don\'t undersell your craft!';
  }
  if (q.includes('description') || q.includes('product')) {
    return '📝 A great product description should include: (1) The raw materials and their source. (2) The making process and techniques used. (3) Your village/region and cultural significance. (4) Care instructions. (5) Size, weight, and variants. Use sensory language — how does it look, feel, smell?';
  }
  if (q.includes('rating') || q.includes('review')) {
    return '⭐ To improve your seller rating: (1) Ship orders within 2 days of placement. (2) Pack products with care — use cushioning for fragile items. (3) Include a handwritten thank-you note. (4) Respond to customer queries within 24 hours. (5) Accurate product photos build trust.';
  }
  if (q.includes('packag')) {
    return '📦 Packaging tips for artisan products: (1) Use eco-friendly materials like jute, newspaper, or recycled cardboard. (2) Wrap fragile pottery in bubble wrap + cloth. (3) For honey, ensure lids are sealed with wax or tape. (4) Include your story card — customers love knowing the maker. (5) Label packages clearly with product name and your shop name.';
  }
  return '🌱 That\'s a great question! As a rural artisan on Vyora, focus on: authenticity, quality consistency, and telling your story. Customers pay premium for genuine handcrafted items. Would you like advice on pricing, packaging, product photography, or customer service?';
};

export default function SellerAssistant() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    const aiResponse = getAIResponse(text);
    setMessages((prev) => [...prev, { role: 'assistant', content: aiResponse }]);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-soft-cream pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-deep-green to-olive-green rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Bot size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-black text-deep-green">Rural AI Assistant</h1>
          <p className="text-gray-500 font-medium mt-2">Your personal business advisor for artisan sellers</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col" style={{ height: '60vh' }}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'assistant' ? 'bg-deep-green' : 'bg-terracotta'
                }`}>
                  {msg.role === 'assistant' ? (
                    <Bot size={18} className="text-white" />
                  ) : (
                    <User size={18} className="text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm font-medium leading-relaxed ${
                    msg.role === 'assistant'
                      ? 'bg-gray-50 text-gray-800 rounded-tl-none'
                      : 'bg-terracotta text-white rounded-tr-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center shrink-0">
                  <Bot size={18} className="text-white" />
                </div>
                <div className="bg-gray-50 rounded-2xl rounded-tl-none px-4 py-3 flex gap-1 items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex gap-2 mb-3 flex-wrap">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs font-semibold px-3 py-1.5 bg-gray-50 hover:bg-terracotta/10 hover:text-terracotta border border-gray-100 rounded-full transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about pricing, packaging, tips..."
                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
              />
              <Button type="submit" icon={Send} size="md" disabled={!input.trim() || loading}>
                Send
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
