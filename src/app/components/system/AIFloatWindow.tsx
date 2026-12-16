import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CloseOutlined, SendOutlined, AudioOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import aiFloatButtonImage from 'figma:asset/eefcde44abc5ffeeafd4c29bd11a37e6bb443de7.png';
import xiaoyuAvatarImage from 'figma:asset/756dfe314fb38126716f95a510053d8b3706a450.png';

export interface AIFloatWindowProps {
  initialPosition?: { x: number; y: number };
  size?: { width: number; height: number };
  theme?: 'light' | 'dark';
  onInteraction?: (type: string, data?: any) => void;
  className?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export const AIFloatWindow: React.FC<AIFloatWindowProps> = ({
  initialPosition = { x: window.innerWidth - 80, y: window.innerHeight - 80 },
  size = { width: 60, height: 60 },
  theme = 'light',
  onInteraction,
  className = '',
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: '你好！我是小语，你的AI成长伙伴。有什么我可以帮你的吗？',
      timestamp: Date.now()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    onInteraction?.('send-message', newMessage);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(inputText),
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (input: string): string => {
    if (input.includes('洛阳') || input.includes('文化')) {
      return '洛阳是十三朝古都，有着非常丰富的历史文化！你想了解龙门石窟、白马寺，还是牡丹花会呢？';
    }
    if (input.includes('学习') || input.includes('作业')) {
      return '学习是一件快乐的事！我们一步一步来，先从今天的任务开始吧。你想先复习语文还是数学呢？';
    }
    if (input.includes('你好') || input.includes('嗨')) {
      return '你好呀！今天过得怎么样？有什么想和小语聊聊的吗？';
    }
    return `我听到你说的了！"${input}" 这是个很好的想法，我们可以一起探索更多哦～`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    onInteraction?.('voice-click', { listening: !isListening });
    if (!isListening) {
      setTimeout(() => {
        setInputText('我想要学习关于洛阳的历史');
        setIsListening(false);
      }, 2000);
    }
  };

  const quickReplies = ['讲个故事', '文化探索', '今日任务', '成长记录'];

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-[360px] h-[520px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white/40 shadow-md bg-white/10 shrink-0">
                  <img 
                    src={xiaoyuAvatarImage} 
                    alt="小语" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-lg leading-tight">小语AI助手</h3>
                  <p className="text-xs text-white/80">
                    {isListening ? '正在聆听...' : '随时为您服务'}
                  </p>
                </div>
              </div>
              <Button
                type="text"
                icon={<CloseOutlined className="text-white text-lg" />}
                onClick={() => setIsExpanded(false)}
                className="hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center p-0"
              />
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full overflow-hidden shrink-0 shadow-sm">
                      <img src={xiaoyuAvatarImage} alt="小语" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-tr-sm'
                        : 'bg-white text-gray-800 shadow-sm rounded-tl-sm border border-gray-100'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-4 py-2 bg-white border-t border-gray-50 shrink-0">
              <div className="flex gap-2 overflow-x-auto">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => {
                      setInputText(reply);
                      setTimeout(() => {
                        const newMsg: ChatMessage = {
                          id: Date.now().toString(),
                          role: 'user',
                          content: reply,
                          timestamp: Date.now()
                        };
                        setMessages(prev => [...prev, newMsg]);
                        setTimeout(() => {
                          const aiResponse: ChatMessage = {
                            id: (Date.now() + 1).toString(),
                            role: 'assistant',
                            content: getAIResponse(reply),
                            timestamp: Date.now()
                          };
                          setMessages(prev => [...prev, aiResponse]);
                        }, 800);
                        setInputText('');
                      }, 100);
                    }}
                    className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-full text-xs whitespace-nowrap hover:bg-purple-100 transition-colors font-medium"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100 shrink-0">
              <div className="flex items-center gap-2">
                 <Button
                  shape="circle"
                  icon={isListening ? <AudioOutlined className="animate-pulse text-red-500" /> : <AudioOutlined />}
                  onClick={toggleListening}
                  className={isListening ? 'border-red-200 bg-red-50' : ''}
                />
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="输入消息..."
                    className="w-full px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm"
                  />
                </div>
                <Button
                  type="primary"
                  shape="circle"
                  icon={<SendOutlined />}
                  onClick={handleSend}
                  className="bg-purple-600 hover:bg-purple-700 border-none shadow-md shadow-purple-200"
                  disabled={!inputText.trim()}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button - Using the character image */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-[68px] h-[68px] rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-shadow relative z-50 overflow-hidden border-2 border-white/80 bg-gradient-to-br from-blue-100 to-purple-100 p-0"
      >
        <img 
          src={aiFloatButtonImage} 
          alt="小语AI" 
          className="w-full h-full object-cover rounded-full"
        />
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full border-2 border-white" />
      </motion.button>
    </div>
  );
};
