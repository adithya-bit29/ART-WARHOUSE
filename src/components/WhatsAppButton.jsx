import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const quickMessages = [
  "Hi, I need information about warehousing services",
  "I'd like to get a quote for storage",
  "What are your operating hours?",
  "I need to speak with someone urgently",
];

const WHATSAPP_NUMBER = "919940663288";

export const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSendMessage = (text) => {
    const messageToSend = text || message;
    if (messageToSend.trim()) {
      const encodedMessage = encodeURIComponent(messageToSend);
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`,
        "_blank"
      );
      setMessage("");
      setIsOpen(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={isOpen ? {} : { scale: [1, 1.1, 1] }}
        transition={{ 
          repeat: isOpen ? 0 : Infinity, 
          duration: 2,
          repeatDelay: 3 
        }}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
      </motion.button>

      {/* Chat Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-[350px] max-w-[calc(100vw-48px)] bg-background rounded-2xl shadow-2xl overflow-hidden border border-border"
          >
            {/* Header */}
            <div className="bg-[#075E54] text-white p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="font-display font-bold text-lg">AW</span>
                </div>
                <div>
                  <h3 className="font-semibold">Art Warehouse</h3>
                  <p className="text-xs text-white/80 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#25D366]"></span>
                    Typically replies within minutes
                  </p>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-[#ECE5DD] min-h-[200px]">
              {/* Welcome Message */}
              <div className="bg-white rounded-lg p-3 shadow-sm max-w-[80%] mb-4">
                <p className="text-sm text-foreground">
                  👋 Hi there! Welcome to Art Warehouse.
                </p>
                <p className="text-sm text-foreground mt-2">
                  How can we help you today?
                </p>
                <span className="text-[10px] text-muted-foreground mt-1 block text-right">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {/* Quick Replies */}
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground mb-2">Quick replies:</p>
                {quickMessages.map((msg, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleSendMessage(msg)}
                    className="block w-full text-left text-sm bg-white rounded-lg p-3 shadow-sm hover:bg-accent/10 transition-colors border border-border"
                  >
                    {msg}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="p-3 bg-background border-t border-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 rounded-full bg-muted border-0 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!message.trim()}
                  className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#128C7E] transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-[10px] text-center text-muted-foreground mt-2">
                Powered by WhatsApp
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default WhatsAppButton;
