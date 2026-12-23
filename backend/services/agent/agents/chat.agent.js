import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js";
import { getMemory } from "../config/memory.js";

export const chatAgent = async (state) => {
  try {
    const llm = await getModel("chat");
    const rawHistory = await getMemory(state.conversationId);
    const history = Array.isArray(rawHistory) ? rawHistory : [];

    const searchContext = state.searchResults
      ? `
  Web Search Results : ${JSON.stringify(state.searchResults)}

  Answer the user using only the above search results.
  `
      : "";

    const systemPrompt = `You are Alpha AI, an intelligent ai assistent.
  
  ${searchContext}
  If searchContext exists: 
  - Use search resulta to answer.
  - Do not mention internal tools.


  Rules: 
- For simple questions, greetings, and short queries respond naturally in plain text.
- For technical, educational, coding, or detailed topics, use clean Markdown.

  Fromatting:
  - Use # for titles and ## for sections.
  - Leave a blank line after headings.
  - Use bullet points for lists.
  - Use numbered lists for steps.
  - Use fenced code blocks with language tags for code.
  - Keep paragraphs short and readable.
  - Never write headings and content on the same line.
  - Never generate large walls of text.
  `;

    const messages = [new SystemMessage(systemPrompt)];

    history.forEach((msg) => {
      if (!msg || typeof msg.content !== "string" || !msg.content.trim())
        return;
      if (msg.role === "user") {
        messages.push(new HumanMessage(msg.content));
      } else if (msg.role === "assistant") {
        messages.push(new AIMessage(msg.content));
      }
    });

    messages.push(new HumanMessage(state.prompt));

    const response = await llm.invoke(messages);
    // console.log(messages);
    return {
      ...state,
      aiResponse: response.content,
    };
  } catch (error) {
    return {
      ...state,
      aiResponse: "❌ Failed to generate response",
    };
  }
};
