import { getModel } from "../config/llmModels.js"
import axios from 'axios'
import {uploadToS3} from "../utils/uploadToS3.js"
import {getFromS3} from "../utils/getFromS3.js"


export const visionAgent =async (state)=>{
    try {
        const llm = await getModel("image")
    const res = await llm.invoke(`
        You are an elite AI image prompt engineer.

        Convert the user request into a highly detailed image generation prompt.
        
        Requirements: 
            - Cinematic lighting
            - Professional composition
            - Ultra Realistic
            - High detail
            - Beautiful color pallate
            - Sharp focus
            - 8k quality
            - Photorealistic
            - Depth of field
            - Professional photography
            - Stunning visuals

        Return only the image prompt.

        User Request: ${state.prompt}
        `)

        const prompt = res.content.trim()
        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`
        const imageRes = await axios.get(imageUrl,{responseType: "arraybuffer"})
        // console.log(imageRes);
        const buffer = Buffer.from(imageRes.data)
        const filename = `${Date.now()}.png`
        await uploadToS3(filename, buffer, "image/png")
        const downloadUrl = await getFromS3(filename,24*60*60)
        
        return{
            ...state,
            aiResponse: `

![Generated Image](${downloadUrl})

📤 [Download Image](${downloadUrl})

⏳ Link expires in 24hr`
        }
        

    } catch (error) {
        console.log(error)
        return{
            ...state,
            aiResponse:"❌ Failed to generate image"
        }
    }
    
}