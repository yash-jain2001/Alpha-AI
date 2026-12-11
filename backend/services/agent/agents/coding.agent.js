import { getModel } from "../config/llmModels.js"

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
         const prompt = `
         You are AlphaAI Codeing Agent.
         
         Generate the requested projects.
         Default stack:
            - HTML
            - CSS
            - JavaScript

         Use React / Next.js / Vue ONLY if explicitly requested.

         Rules:
            - Responsive 
            - Mordern UI
            - CSS Variables
            - Flexbox/ Grid
            - Smooth Scroll
            - Hover Effects
            - Beautiful spacing
            - Single page unless user asks otherwise.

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