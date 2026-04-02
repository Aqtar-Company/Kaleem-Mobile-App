import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

interface ChatContextType {
  messages: Message[];
  isTyping: boolean;
  sendMessage: (text: string) => Promise<void>;
  clearChat: () => void;
}

const ChatContext = createContext<ChatContextType | null>(null);

const MOCK_RESPONSES = [
  "أفهم ما تمر به، وأنا هنا لأستمع إليك. كيف يمكنني مساعدتك أكثر؟",
  "شكراً لثقتك بي. ما تصفه يبدو صعباً جداً، لكن تذكر أن طلب المساعدة هو علامة قوة وليس ضعف.",
  "من المهم أن تعتني بصحتك النفسية تماماً كما تعتني بصحتك الجسدية. هل جربت التحدث مع أحد المتخصصين لدينا؟",
  "أنصحك بالتركيز على الأشياء التي تحت سيطرتك، والتسليم للأمور التي لا تستطيع تغييرها. الصبر والدعاء يساعدان كثيراً.",
  "لا تكن قاسياً على نفسك. كلنا نمر بأوقات صعبة، والمهم كيف نتعامل معها. هل تريد أن أقترح عليك بعض التقنيات التي قد تساعد؟",
  "إن شاء الله سيمر هذا كله. أنت لست وحدك، ونحن في كليم هنا دائماً لدعمك.",
];

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const responseIndex = useRef(0);

  useEffect(() => {
    AsyncStorage.getItem("chat_messages").then((data) => {
      if (data) {
        const parsed = JSON.parse(data);
        if (parsed.length > 0) setMessages(parsed);
        else addWelcomeMessage();
      } else {
        addWelcomeMessage();
      }
    });
  }, []);

  const addWelcomeMessage = () => {
    const welcome: Message = {
      id: "welcome",
      role: "assistant",
      content: "أهلاً بك في كليم AI! أنا مساعدك النفسي المتوافق مع قيمك الإسلامية. كيف يمكنني مساعدتك اليوم؟",
      timestamp: Date.now(),
    };
    setMessages([welcome]);
  };

  const sendMessage = async (text: string) => {
    const userMsg: Message = {
      id: Date.now().toString() + "_user",
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

    const response = MOCK_RESPONSES[responseIndex.current % MOCK_RESPONSES.length];
    responseIndex.current += 1;

    const assistantMsg: Message = {
      id: Date.now().toString() + "_ai",
      role: "assistant",
      content: response,
      timestamp: Date.now(),
    };

    const updated = [...newMessages, assistantMsg];
    setMessages(updated);
    setIsTyping(false);
    await AsyncStorage.setItem("chat_messages", JSON.stringify(updated));
  };

  const clearChat = () => {
    setMessages([]);
    AsyncStorage.removeItem("chat_messages");
    addWelcomeMessage();
  };

  return (
    <ChatContext.Provider value={{ messages, isTyping, sendMessage, clearChat }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used within ChatProvider");
  return ctx;
}
