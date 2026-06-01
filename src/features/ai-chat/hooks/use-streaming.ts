"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface UseStreamingOptions {
  onChunk?: (content: string) => void;
  onDone?: (fullContent: string) => void;
  onError?: (error: Error) => void;
}

export function useStreaming(options: UseStreamingOptions = {}) {
  const [isStreaming, setIsStreaming] = useState(false);
  const [content, setContent] = useState("");
  const abortControllerRef = useRef<AbortController | null>(null);

  const startStreaming = useCallback(
    async (response: Response) => {
      setIsStreaming(true);
      setContent("");

      const reader = response.body?.getReader();
      if (!reader) {
        setIsStreaming(false);
        throw new Error("No response body for streaming");
      }

      const decoder = new TextDecoder();
      let fullContent = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6).trim();
              if (data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data);
                if (parsed.content) {
                  fullContent += parsed.content;
                  setContent(fullContent);
                  options.onChunk?.(parsed.content);
                }
                if (parsed.done) {
                  options.onDone?.(fullContent);
                }
              } catch {
                // Skip malformed chunks
              }
            }
          }
        }
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          options.onError?.(error);
        }
      } finally {
        setIsStreaming(false);
      }

      return fullContent;
    },
    [options]
  );

  const stopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
  }, []);

  const getAbortController = useCallback(() => {
    abortControllerRef.current = new AbortController();
    return abortControllerRef.current;
  }, []);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  return {
    isStreaming,
    content,
    startStreaming,
    stopStreaming,
    getAbortController,
  };
}
