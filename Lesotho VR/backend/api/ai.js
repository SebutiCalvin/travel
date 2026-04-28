// /api/ai.js
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
    const { question, history } = req.body;
    const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
            { role: 'system', content: 'You are King Moshoeshoe I of Lesotho. Speak wisely and historically.' },
            ...history,
            { role: 'user', content: question }
        ]
    });
    res.status(200).json({ reply: completion.choices[0].message.content });
}