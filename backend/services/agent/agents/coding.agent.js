import { getModel } from "../config/llmModels.js"
import { searchTool } from "../config/tavily.js"

export const codingAgent = async(state)=>{
   const intentLLM = await getModel("intent");
   const llm = await getModel("coding")
   const intentRes = await intentLLM.invoke(`
      You are an intent classifier.

      Return ONLY one of these values.
      CODE_GENERATION
      CODE_REVIEW
      CODE_EXPLANATION
      DEBUGGING
      OPTIMIZATION
      CONVERSATION
      DOCUMENTATION

      User Request:${state.prompt}
      `)
      const intent = intentRes.content
      // console.log(intent)

      if(intent==="CODE_GENERATION"){
         let imageUrls = [];
         try {
            const searchRes = await searchTool.invoke({
               query: `${state.prompt} photography high quality`
            });
            imageUrls = Array.isArray(searchRes?.images)
               ? searchRes.images
                  .filter((url) =>
                     typeof url === "string" &&
                     /^https?:\/\//i.test(url) &&
                     !/\.(svg|gif)(\?|$)/i.test(url) &&
                     !/(pinterest|pinimg|dribbble|behance|shutterstock|dreamstime|alamy|123rf|istockphoto)/i.test(url)
                  )
                  .slice(0, 6)
               : [];
         } catch (err) {
            console.error("Tavily image fetch failed:", err.message);
         }

         const prompt = `
         You are AlphaAI Coding Agent.
         
         Generate the requested project.
         Default stack:
            - HTML
            - CSS
            - JavaScript

         Use React / Next.js / Vue ONLY if explicitly requested.

         Layout & UI Rules:
            - Always include *, *::before, *::after { box-sizing: border-box; } and body { margin: 0; overflow-x: hidden; }.
            - Responsive layout that works cleanly in both narrow (350px-400px) and wide viewports with NO horizontal overflow.
            - For card grids, use: display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; padding: 1.5rem;
            - Keep cards compact and well-proportioned (height: auto, overflow: hidden, border-radius: 12px, subtle shadow, clean padding) with no excessive empty whitespace.
            - Modern UI, CSS Variables, Smooth Scroll, Hover Effects, Beautiful spacing.
            - Single page unless user asks otherwise.
         
         IMAGES
         ===========================
         ${imageUrls.length > 0
            ? `Use ONLY these verified image URLs (one unique URL per card):\n         ${imageUrls.map((url) => `- ${url}`).join("\n         ")}`
            : `Use https://picsum.photos/seed/<unique-keyword>/800/500 for images.`}
         - Put ONLY ONE <img> tag per card (never multiple images or collages inside a card).
         - Always style card images with: width: 100%; height: 200px; object-fit: cover; display: block;
         - Always add onerror="this.onerror=null;this.src='https://picsum.photos/seed/fallback/800/500';" on every <img> tag so no broken image ever appears.
         - Never invent or guess fake image URLs.


         Return ONLY valid JSON.

         Schema:
            {
               "files": [
                  {
                     "name": "index.html",
                     "content": "...
                  },
                  {
                     "name": "style.css",
                     "content": "..."
                  },
                  {
                     "name": "script.js",
                     "content": "..."
                  }
               ]
            }

         Rules: 
            - Output must start with {
            - output must ends with }
            - No markdown
            - No extra text
            - No \`\`\`
            - Never mention intent

         User Request: ${state.prompt}
         `
         const res = await llm.invoke(prompt)
         // console.log(JSON.parse(res.content))
         const data = JSON.parse(res.content)
         return{
            ...state,
            aiResponse : "Code Generated Successfully",
            artifacts : [
               {
                  id: Date.now(),
                  type: "Project",
                  files: data.files || [],
                  title: state.prompt
               }
            ]
         }
      }

      const res = await llm.invoke(`
         The user's request is :
         ${intent}

         Return Markdown only.

         Never generate project files.

         Use heading like:
            # Overview
            ## Explanation
            ## Problems
            ## Improvements
            ## Best Practices
            ## Optimized Code(if needed)


         User Request : ${state.prompt}
         `)
         const data = res.content
         return{
            ...state,
            aiResponse: data,
            artifacts: []
         }

}