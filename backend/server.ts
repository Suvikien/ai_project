import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors'

const app: Express = express();
const port = 3000;

import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({});

app.use(cors());

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.post('/api/chat', async (req: Request, res: Response) => {
    try{
        const interaction = await ai.interactions.create({ // create the interaction, the input is what ever the user sends
            model: "gemini-3.5-flash",
            input: req.body.prompt,
            generation_config: {
                "thinking_level": "minimal"
            }
        });
        res.json({reply: interaction.output_text}); // reply is the kew name, holding the text which sends back
    }catch(err){
        console.log(err);
        res.status(500).send('Internal Server Error');
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});