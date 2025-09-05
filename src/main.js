import fs from "fs";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: '', // ключ лучше хранить в переменных окружения
});

async function transcribe() {
    try {
        // путь к файлу
        const audioFilePath = "path";

        // запрос в whisper
        const response = await openai.audio.transcriptions.create({
            file: fs.createReadStream(audioFilePath),
            model: "whisper-1",
            language: "ru", // можно убрать, если хочешь автоопределение
        });

        // текст из ответа
        const text = response.text;

        // записываем в файл
        fs.writeFileSync("output", text, "utf-8");
        console.log("✅ Расшифровка сохранена в result.txt");
    } catch (err) {
        console.error("Ошибка при расшифровке:", err);
    }
}

transcribe();