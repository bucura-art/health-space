'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import './home-modules.css';

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'ai' | 'user';
  content: string;
  timestamp: string;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, onClose }) => {
  const getCurrentTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() && !selectedFile) return;
    
    const userMsgContent = input.trim();
    const fileToUpload = selectedFile;
    let userMsg: Message;

    if (fileToUpload) {
      userMsg = { role: 'user', content: `[File: ${fileToUpload.name}] ${userMsgContent}`, timestamp: getCurrentTime() };
    } else {
      userMsg = { role: 'user', content: userMsgContent, timestamp: getCurrentTime() };
    }

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setSelectedFile(null); // Clear selected file after sending
    if (fileInputRef.current) fileInputRef.current.value = '';
    setIsLoading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('message', userMsgContent);
      
      const history = messages
        .slice(messages.findIndex(m => m.role === 'user'))
        .map(m => ({
          role: m.role === 'ai' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }));
      formData.append('history', JSON.stringify(history));

      if (fileToUpload) {
        formData.append('file', fileToUpload);
      }

      const responseText = await new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/api/chat');

        // Track upload progress for files
        if (fileToUpload && xhr.upload) {
          xhr.upload.onprogress = (event) => {
            if (event.lengthComputable) {
              const percentComplete = Math.round((event.loaded / event.total) * 100);
              setUploadProgress(percentComplete);
            }
          };
        }

        xhr.onload = () => {
          setUploadProgress(0); // Hide bar as soon as upload finishes
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(xhr.responseText);
          } else {
            reject(new Error(xhr.statusText));
          }
        };

        xhr.onerror = () => {
          setUploadProgress(0);
          reject(new Error('Network Error'));
        };

        xhr.send(formData);
      });

      const data = JSON.parse(responseText);
      setMessages(prev => [...prev, { role: 'ai', content: data.text || data.error, timestamp: getCurrentTime() }]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', content: "I'm sorry, my child. I'm having trouble connecting right now.", timestamp: getCurrentTime() }]);
    } finally {
      setIsLoading(false);
      setUploadProgress(0);
    }
  };

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const MAX_SIZE = 5 * 1024 * 1024; // 5MB
      const isAllowed = file.type.startsWith('image/') || file.type === 'application/pdf';
      
      if (!isAllowed) {
        alert('Only images and PDFs are allowed.');
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }

      if (file.size > MAX_SIZE) {
        alert('File is too large. Maximum size is 5MB.');
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }

      setSelectedFile(file);
    }
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (!isOpen) return null;

  return (
    <>
    <div className="fixed inset-0 z-100 flex items-end justify-end pointer-events-none p-0 md:p-6">
      {/* Backdrop for Mobile */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm md:hidden pointer-events-auto" onClick={onClose} />
      
      {/* Widget Container: Fullscreen on mobile, Floating on Desktop (smaller) */}
      <div 
        className="relative w-full h-full md:h-[450px] md:w-[350px] pointer-events-auto"
        style={{ animation: 'widget-slide-up 0.3s ease-out forwards' }}
      >
        <div className="relative bg-white h-full flex flex-col shadow-2xl overflow-hidden border-t md:border border-white md:rounded-[2.5rem]">
          
          {/* Header */}
          <div className="p-4 bg-white border-b border-stone-100 flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-lg border-2 border-brand-blue">
              <Image 
                src="/images/app-logo.jpg" 
                alt="Auntie Avatar" 
                fill 
                sizes="40px"
                className="object-cover" 
              />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-base">Baza Shangazi</h4>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Online & Caring</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="grow overflow-y-auto p-5 space-y-4 custom-scrollbar bg-white">
            {messages.length === 0 && !isLoading && (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-2 opacity-40">
                <span className="text-4xl">👋</span>
                <p className="text-sm font-bold text-stone-500 uppercase tracking-widest">Baza shangazi</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'ai' ? 'items-start' : 'items-end'}`}>
                <div className={msg.role === 'ai' ? 'chat-bubble-ai' : 'chat-bubble-user'}>
                  {msg.content}
                </div>
                <span className="message-timestamp">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="chat-bubble-ai flex items-center gap-1.5 py-4 px-4">
                <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-bounce delay-200"></div>
                <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-bounce delay-400"></div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-stone-50">
            {/* Upload Progress Bar */}
            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="mb-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Uploading to Shangazi...</span>
                  <span className="text-[10px] font-bold text-brand-blue">{uploadProgress}%</span>
                </div>
                <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-blue h-full transition-all duration-300 ease-out" 
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
            {selectedFile && (
              <div className="flex items-center justify-between bg-blue-50 text-brand-blue text-xs font-medium px-3 py-2 rounded-lg mb-2">
                <span>Attached: {selectedFile.name}</span>
                <button onClick={clearSelectedFile} className="text-stone-500 hover:text-stone-700">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            )}
            <div className="relative flex items-center">
              {/* Hidden file input */}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*,application/pdf"
                className="hidden" 
              />
              {/* Attachment button */}
              <button onClick={handleAttachmentClick} className="absolute left-2 p-2 text-stone-400 hover:text-[#005aff] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94a3 3 0 114.243 4.243l-10.53 10.53a1.5 1.5 0 01-2.121-2.121l9.645-9.645" />
                </svg>
              </button>
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Baza shangazi.."
                className="w-full bg-white border-2 border-blue-50 rounded-2xl py-3 pl-12 pr-14 font-medium text-sm text-stone-800 focus:outline-none focus:border-brand-blue"
              />
              <button onClick={handleSend} className="absolute right-1.5 bg-[#005aff] text-white p-2.5 rounded-xl">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Close button at bottom right */}
        <button
          onClick={onClose}
          className="absolute bottom-20 right-4 z-10 p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors shadow-md"
        >
          <svg className="w-5 h-5 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
    </div>
    </>
  );
};

export default ChatWidget;