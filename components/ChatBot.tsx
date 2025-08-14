
import React, { useState, useContext, useRef, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import Icon from './Icon';
import Spinner from './Spinner';
import type { ChatMessage } from '../types';
import { getAiResponse } from '../services/geminiService';
import { fetchSuppliersByPincode } from '../services/apiService';


const ChatBot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { cart } = useContext(AppContext);
    // In a real app, user's pincode would be from their profile
    const [pincode] = useState('110001'); 
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if(isOpen && messages.length === 0) {
            setMessages([{ role: 'model', text: 'Hello! I am Aqua, your personal water delivery assistant. How can I help you today?' }]);
        }
    }, [isOpen, messages.length]);

    const handleSend = async () => {
        if (input.trim() === '' || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // Fetch fresh supplier data to provide the most current context
            const suppliers = await fetchSuppliersByPincode(pincode);
            const aiResponseText = await getAiResponse(input, suppliers, cart);
            const modelMessage: ChatMessage = { role: 'model', text: aiResponseText };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error('Chatbot error:', error);
            const errorMessage: ChatMessage = { role: 'model', text: 'Sorry, I encountered an error. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-primary text-white rounded-full p-4 shadow-lg hover:bg-dark transition-transform duration-200 hover:scale-110 z-50"
                aria-label="Open AI Assistant"
            >
                <Icon name="chat-bubble" className="h-8 w-8" />
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-6 w-full max-w-sm h-[60vh] bg-white rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden border">
                    <div className="p-4 bg-primary text-white flex justify-between items-center">
                        <h3 className="font-bold text-lg">Aqua AI Assistant</h3>
                        <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-white/20">
                            <Icon name="x" className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="flex-grow p-4 overflow-y-auto bg-gray-50">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex my-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`px-4 py-2 rounded-2xl max-w-xs ${msg.role === 'user' ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-800'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start my-2">
                                <div className="px-4 py-2 rounded-2xl bg-gray-200 text-gray-800 flex items-center gap-2">
                                   <Spinner /> Thinking...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-4 border-t bg-white flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask me anything..."
                            className="w-full border rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button onClick={handleSend} className="bg-primary text-white p-3 rounded-full hover:bg-dark disabled:bg-gray-400" disabled={isLoading}>
                            <Icon name="send" className="h-5 w-5"/>
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatBot;
