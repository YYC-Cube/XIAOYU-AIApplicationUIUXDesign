import React, { useState, useRef } from 'react';
import { ChatMessage } from '@/types';

export interface AIFloatWindowProps {
  initialPosition?: { x: number; y: number };
  className?: string;
}

export const AIFloatWindow: React.FC<AIFloatWindowProps> = ({
  initialPosition = { x: 20, y: 20 },
  className = '',
}) => {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: '你好！我是小语AI助手，很高兴为你服务！有什么我可以帮助你的吗？',
      timestamp: new Date().toISOString(),
    },
  ]);
  
  const floatWindowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isExpanded) return;
    setIsDragging(true);
    const startX = e.clientX - position.x;
    const startY = e.clientY - position.y;
    
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX - startX,
        y: e.clientY - startY,
      });
    };
    
    const handleMouseUp = () => {
      setIsDragging(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText,
      timestamp: new Date().toISOString(),
    };
    
    setMessages([...messages, newMessage]);
    setInputText('');
    
    // Simulate AI response
    setTimeout(() => {
      const response: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(inputText),
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, response]);
    }, 1000);
  };

  const getAIResponse = (input: string): string => {
    const responses = [
      '这是一个很好的问题！让我来帮你解答。',
      '我理解你的意思了，建议你可以尝试...',
      '根据你的年龄阶段，我推荐你学习...',
      '你做得很棒！继续保持这样的学习态度。',
      '让我们一起探索河洛文化的奥秘吧！',
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const suggestions = ['今天学什么？', '讲个故事', '龙门石窟', '帮我写日记'];

  return (
    <div
      ref={floatWindowRef}
      className={`ai-float-window ${className}`}
      style={{
        position: 'fixed',
        right: isExpanded ? '20px' : `${position.x}px`,
        bottom: isExpanded ? '20px' : `${position.y}px`,
        width: isExpanded ? '380px' : '60px',
        height: isExpanded ? '600px' : '60px',
        zIndex: 9999,
        transition: isExpanded ? 'all 0.3s ease' : 'none',
      }}
      onMouseDown={handleMouseDown}
    >
      {isExpanded ? (
        <div className="h-full flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <p className="font-semibold">小语AI助手</p>
                  <p className="text-xs text-white/90">
                    {isListening ? '正在聆听...' : '随时为您服务'}
                  </p>
                </div>
              </div>
              <button
                onClick={toggleExpanded}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
              >
                ✕
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t bg-white">
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => setIsListening(!isListening)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all ${
                  isListening 
                    ? 'bg-red-500 text-white animate-pulse' 
                    : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                }`}
              >
                {isListening ? '🎤' : '🎙️'}
              </button>
              <input
                type="text"
                placeholder="输入消息..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
              >
                发送
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setInputText(suggestion);
                    setTimeout(() => handleSendMessage(), 100);
                  }}
                  className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-full text-xs whitespace-nowrap hover:bg-purple-200 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          className="w-full h-full rounded-full bg-gradient-to-br from-purple-600 to-pink-500 shadow-lg cursor-pointer hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center text-3xl"
          onClick={toggleExpanded}
        >
          <span>🤖</span>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
            3
          </div>
        </div>
      )}
    </div>
  );
};
