import { z } from "zod";
import type { AITool } from "../types";

const searchWebSchema = z.object({
  query: z.string().describe("The search query"),
  maxResults: z.number().min(1).max(10).optional().describe("Maximum number of results"),
});

const readUrlSchema = z.object({
  url: z.string().url().describe("The URL to read"),
  format: z.enum(["text", "markdown", "html"]).optional().describe("Output format"),
});

const calculateSchema = z.object({
  expression: z.string().describe("Mathematical expression to evaluate"),
});

const codeExecuteSchema = z.object({
  code: z.string().describe("The code to execute"),
  language: z.enum(["javascript", "typescript", "python"]).describe("Programming language"),
});

const databaseQuerySchema = z.object({
  query: z.string().describe("The database query to execute"),
  parameters: z.record(z.unknown()).optional().describe("Query parameters"),
});

// ---- Safe Math Expression Parser (recursive descent) ----
// This parser only supports: numbers, +, -, *, /, %, (, )
// No variable access, no function calls, no property access — eliminates code injection.

class MathParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MathParseError";
  }
}

class SafeMathParser {
  private pos = 0;
  private readonly input: string;

  constructor(input: string) {
    this.input = input;
  }

  parse(): number {
    this.pos = 0;
    this.skipWhitespace();
    const result = this.parseExpression();
    this.skipWhitespace();
    if (this.pos < this.input.length) {
      throw new MathParseError(`Unexpected character at position ${this.pos}: "${this.input[this.pos]}"`);
    }
    return result;
  }

  // expression = term (('+' | '-') term)*
  private parseExpression(): number {
    let left = this.parseTerm();
    while (this.pos < this.input.length) {
      this.skipWhitespace();
      const ch = this.input[this.pos];
      if (ch === "+") {
        this.pos++;
        const right = this.parseTerm();
        left = left + right;
      } else if (ch === "-") {
        this.pos++;
        const right = this.parseTerm();
        left = left - right;
      } else {
        break;
      }
    }
    return left;
  }

  // term = unary (('*' | '/' | '%') unary)*
  private parseTerm(): number {
    let left = this.parseUnary();
    while (this.pos < this.input.length) {
      this.skipWhitespace();
      const ch = this.input[this.pos];
      if (ch === "*") {
        this.pos++;
        const right = this.parseUnary();
        left = left * right;
      } else if (ch === "/") {
        this.pos++;
        const right = this.parseUnary();
        if (right === 0) {
          throw new MathParseError("Division by zero");
        }
        left = left / right;
      } else if (ch === "%") {
        this.pos++;
        const right = this.parseUnary();
        left = left % right;
      } else {
        break;
      }
    }
    return left;
  }

  // unary = ('-' | '+') unary | primary
  private parseUnary(): number {
    this.skipWhitespace();
    if (this.pos < this.input.length && this.input[this.pos] === "-") {
      this.pos++;
      return -this.parseUnary();
    }
    if (this.pos < this.input.length && this.input[this.pos] === "+") {
      this.pos++;
      return this.parseUnary();
    }
    return this.parsePrimary();
  }

  // primary = number | '(' expression ')'
  private parsePrimary(): number {
    this.skipWhitespace();

    if (this.pos < this.input.length && this.input[this.pos] === "(") {
      this.pos++; // consume '('
      const result = this.parseExpression();
      this.skipWhitespace();
      if (this.pos >= this.input.length || this.input[this.pos] !== ")") {
        throw new MathParseError("Missing closing parenthesis");
      }
      this.pos++; // consume ')'
      return result;
    }

    return this.parseNumber();
  }

  // number = digit+ ('.' digit+)?
  private parseNumber(): number {
    this.skipWhitespace();
    const start = this.pos;

    if (this.pos < this.input.length && this.input[this.pos] === ".") {
      throw new MathParseError(`Invalid number at position ${this.pos}`);
    }

    while (this.pos < this.input.length && this.isDigit(this.input[this.pos])) {
      this.pos++;
    }

    if (this.pos < this.input.length && this.input[this.pos] === ".") {
      this.pos++;
      const decimalStart = this.pos;
      while (this.pos < this.input.length && this.isDigit(this.input[this.pos])) {
        this.pos++;
      }
      if (this.pos === decimalStart) {
        throw new MathParseError(`Invalid number at position ${start}`);
      }
    }

    if (this.pos === start) {
      throw new MathParseError(`Expected number at position ${this.pos}`);
    }

    const numStr = this.input.slice(start, this.pos);
    const result = parseFloat(numStr);
    if (!isFinite(result)) {
      throw new MathParseError(`Number out of range: ${numStr}`);
    }
    return result;
  }

  private isDigit(ch: string): boolean {
    return ch >= "0" && ch <= "9";
  }

  private skipWhitespace(): void {
    while (this.pos < this.input.length && /\s/.test(this.input[this.pos])) {
      this.pos++;
    }
  }
}

const builtInTools: AITool[] = [
  {
    name: "search_web",
    description: "Search the web for information using a query string",
    parameters: searchWebSchema,
    execute: async (params: unknown) => {
      const parsed = searchWebSchema.parse(params);
      return {
        query: parsed.query,
        results: [
          { title: "Example Result", url: "https://example.com", snippet: "This is a placeholder search result." },
        ],
        message: "Web search is a placeholder - integrate with a real search API in production.",
      };
    },
  },
  {
    name: "read_url",
    description: "Read and extract content from a URL",
    parameters: readUrlSchema,
    execute: async (params: unknown) => {
      const parsed = readUrlSchema.parse(params);
      return {
        url: parsed.url,
        content: "URL content extraction is a placeholder - integrate with a real web reader in production.",
      };
    },
  },
  {
    name: "calculate",
    description: "Evaluate a mathematical expression safely",
    parameters: calculateSchema,
    execute: async (params: unknown) => {
      const parsed = calculateSchema.parse(params);
      try {
        const parser = new SafeMathParser(parsed.expression);
        const result = parser.parse();
        return { expression: parsed.expression, result };
      } catch (err) {
        const message = err instanceof MathParseError ? err.message : "Invalid mathematical expression";
        return { expression: parsed.expression, error: message };
      }
    },
  },
  {
    name: "code_execute",
    description: "Execute code in a sandboxed environment",
    parameters: codeExecuteSchema,
    execute: async (params: unknown) => {
      const parsed = codeExecuteSchema.parse(params);
      return {
        code: parsed.code,
        language: parsed.language,
        output: "Code execution is a placeholder - integrate with a real sandbox in production.",
      };
    },
  },
  {
    name: "database_query",
    description: "Execute a database query with optional parameters",
    parameters: databaseQuerySchema,
    execute: async (params: unknown) => {
      const parsed = databaseQuerySchema.parse(params);
      return {
        query: parsed.query,
        rows: [],
        message: "Database query execution is a placeholder - integrate with your database layer in production.",
      };
    },
  },
];

class ToolRegistry {
  private tools: Map<string, AITool> = new Map();

  constructor() {
    for (const tool of builtInTools) {
      this.tools.set(tool.name, tool);
    }
  }

  register(tool: AITool): void {
    if (this.tools.has(tool.name)) {
      throw new Error(`Tool "${tool.name}" is already registered.`);
    }
    this.tools.set(tool.name, tool);
  }

  get(name: string): AITool | undefined {
    return this.tools.get(name);
  }

  getByName(names: string[]): AITool[] {
    return names
      .map((name) => this.tools.get(name))
      .filter((tool): tool is AITool => tool !== undefined);
  }

  list(): AITool[] {
    return Array.from(this.tools.values());
  }

  listNames(): string[] {
    return Array.from(this.tools.keys());
  }

  unregister(name: string): boolean {
    return this.tools.delete(name);
  }

  has(name: string): boolean {
    return this.tools.has(name);
  }
}

export const toolRegistry = new ToolRegistry();

export function registerTool(tool: AITool): void {
  toolRegistry.register(tool);
}

export function getTool(name: string): AITool | undefined {
  return toolRegistry.get(name);
}

export function getToolsByName(names: string[]): AITool[] {
  return toolRegistry.getByName(names);
}
