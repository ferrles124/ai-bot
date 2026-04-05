import { pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.0';

let generator;
const chat = document.getElementById('chat');
const status = document.getElementById('status');

// Modeli başlat
async function init() {
    try {
        generator = await pipeline('text-generation', 'HuggingFaceTB/SmolLM2-360M-Instruct');
        status.innerText = "Model Hazır! Çevrimdışı çalışabilir.";
        status.style.background = "#28a745";
    } catch (e) {
        status.innerText = "Hata oluştu!";
    }
}

async function send() {
    const input = document.getElementById('user-input');
    const text = input.value.trim();
    if(!text || !generator) return;

    chat.innerHTML += `<div class="msg"><span class="user">Sen:</span> ${text}</div>`;
    input.value = "";

    const output = await generator(text, { max_new_tokens: 100, temperature: 0.7 });
    const response = output[0].generated_text.replace(text, "").trim();
    
    chat.innerHTML += `<div class="msg"><span class="bot">Bot:</span> ${response}</div>`;
    chat.scrollTop = chat.scrollHeight;
}

document.getElementById('send-btn').onclick = send;
init();
