const API_KEY = "AQ.Ab8RN6I_nCHNtDhkR4t3KuyvF52lJRY4injTyyxoWptFj_kuKg";

/* Chat Box */

const chatBox = document.getElementById("chatBox");

/* Add User Message */

function addUserMessage(text){

    chatBox.innerHTML += `
    <div class="user-message">
        ${text}
    </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;
}

/* Add Bot Message */

function addBotMessage(text){

    chatBox.innerHTML += `
    <div class="bot-message">
        ${text}
    </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;
}

/* Gemini API Call */

async function askGemini(userMessage){

    try{

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    contents:[
                        {
                            parts:[
                                {
                                    text:`
You are an AI healthcare assistant.

User Symptoms:
${userMessage}

Instructions:
1. Analyze symptoms.
2. Suggest possible causes.
3. Recommend doctor specialization.
4. Mention urgency level:
   - Low
   - Moderate
   - High
5. Give basic health advice.
6. Do NOT give a final diagnosis.
7. Keep response simple and user-friendly.
`
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if(data.candidates &&
           data.candidates.length > 0){

            return data.candidates[0]
            .content.parts[0].text;
        }

        return "Unable to analyze symptoms.";

    }
    catch(error){

        console.error(error);

        return "⚠️ Error connecting to AI service.";
    }
}

/* Send Message */

async function sendMessage(){

    const input =
    document.getElementById("userInput");

    const message =
    input.value.trim();

    if(message === "") return;

    addUserMessage(message);

    input.value = "";

    addBotMessage("⏳ Analyzing symptoms...");

    const aiReply =
    await askGemini(message);

    const messages =
    document.querySelectorAll(".bot-message");

    messages[messages.length - 1]
    .innerHTML = aiReply;

    chatBox.scrollTop =
    chatBox.scrollHeight;
}

/* Enter Key Support */

document
.getElementById("userInput")
.addEventListener(
"keypress",
function(event){

    if(event.key === "Enter"){

        sendMessage();

    }

}
);

/* Voice Assistant */

const voiceBtn =
document.getElementById("voiceBtn");

if("webkitSpeechRecognition" in window){

    const recognition =
    new webkitSpeechRecognition();

    recognition.lang = "en-US";

    voiceBtn.addEventListener(
    "click",
    ()=>{
        recognition.start();
    });

    recognition.onresult =
    (event)=>{

        document.getElementById(
        "userInput"
        ).value =
        event.results[0][0].transcript;

    };

}

/* SOS Button */

const sosBtn =
document.getElementById("sosBtn");

if(sosBtn){

    sosBtn.addEventListener(
    "click",
    ()=>{

        alert(
        "🚨 Emergency!\nCall Ambulance: 108"
        );

        window.location.href =
        "tel:108";

    });

}

/* Dark Mode */

const darkBtn =
document.getElementById("darkBtn");

if(darkBtn){

    darkBtn.addEventListener(
    "click",
    ()=>{

        document.body.classList.toggle(
        "dark"
        );

    });

}

/* Welcome Message */

window.onload = ()=>{

    addBotMessage(`
👋 Welcome to HealthCare AI

Please describe your symptoms.

Examples:
• Fever and cough
• Chest pain
• Headache and nausea
• Skin rash

I will help identify possible issues and suggest the appropriate doctor.
`);

};