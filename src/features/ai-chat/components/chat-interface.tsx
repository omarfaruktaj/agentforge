"use client";

import { useRef, useEffect } from "react";
import { Trash2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMessageBubble } from "./chat-message";
import { ChatInput } from "./chat-input";
import { ProviderSelect } from "./provider-select";
import { useChat } from "../hooks/use-chat";

export function ChatInterface() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    isStreaming,
    provider,
    model,
    sendMessage,
    stopStreaming,
    clearMessages,
    setProvider,
    setModel,
  } = useChat();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">AI Chat</h2>
        </div>
        <div className="flex items-center gap-3">
          <ProviderSelect
            provider={provider}
            model={model}
            onProviderChange={setProvider}
            onModelChange={setModel}
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={clearMessages}
            disabled={isStreaming || messages.length === 0}
            title="Clear conversation"
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Clear conversation</span>
          </Button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-8">
            <div className="rounded-full bg-primary/10 p-4">
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold">Start a Conversation</h3>
              <p className="mt-1 text-sm text-muted-foreground max-w-sm">
                Send a message to start chatting with AI. Select your preferred
                provider and model above.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                "Explain quantum computing",
                "Write a Python web scraper",
                "Summarize the latest AI trends",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                  className="rounded-full border bg-background px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-1 py-2">
            {messages.map((message) => (
              <ChatMessageBubble key={message.id} message={message} />
            ))}
          </div>
        )}
      </div>

      <ChatInput
        onSend={sendMessage}
        onStop={stopStreaming}
        isStreaming={isStreaming}
      />
    </div>
  );
}
