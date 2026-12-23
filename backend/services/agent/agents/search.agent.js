import { searchTool } from "../config/tavily.js";

export const searchAgent = async (state) => {
  try {
    const today = new Date().toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const isTimeSensitive = /\b(today|today's|current|latest|now|recent)\b/i.test(state.prompt);
    const query = isTimeSensitive ? `${state.prompt} ${today}` : state.prompt;

    const results = await searchTool.invoke({
      query,
    });
    console.log(results);
    return {
      ...state,
      searchResults: results,
      images: results.images,
    };
  } catch (error) {
    return {
      ...state,
      searchResults: [],
      images: [],
    };
  }
};
