let selectedDate = "";
let selectedTime = "";
let selectedActivity = "";

// ⚠️ ჩასვი შენი მონაცემები:
const TELEGRAM_BOT_TOKEN = "8422014990:AAEO-aQnpRuUURs7hi7Rc6gxmEA9vFhnXJk";
const TELEGRAM_CHAT_ID = "5859523629"; // მაგ: "123456789"

const noBtn = document.getElementById("no-btn");

// "არა" ღილაკის შორს გაქცევის ლოგიკა (მთლიან ეკრანზე)
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 40;
    const maxY = window.innerHeight - noBtn.offsetHeight - 40;

    const randomX = Math.max(20, Math.floor(Math.random() * maxX));
    const randomY = Math.max(20, Math.floor(Math.random() * maxY));

    noBtn.style.position = "fixed";
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

// ეტაპების გადართვა
function nextStep(stepNumber) {
    document.querySelectorAll(".step").forEach(step => {
        step.classList.remove("active");
    });
    document.getElementById(`step-${stepNumber}`).classList.add("active");
}

// დროის არჩევა
function goToActivities() {
    const dateVal = document.getElementById("date-input").value;
    const timeVal = document.getElementById("time-input").value;

    if (!dateVal || !timeVal) {
        alert("გთხოვ, აირჩიო თარიღი და დრო! ⏰");
        return;
    }

    selectedDate = dateVal;
    selectedTime = timeVal;
    nextStep(3);
}

// აქტივობის არჩევა, Telegram-ში გაგზავნა და ფინალი
function selectActivity(activity) {
    selectedActivity = activity;

    document.getElementById("summary-date").innerText = `📅 თარიღი: ${selectedDate}`;
    document.getElementById("summary-time").innerText = `⏰ დრო: ${selectedTime}`;
    document.getElementById("summary-activity").innerText = `🎯 გეგმა: ${selectedActivity}`;

    // Telegram-ში შეტყობინების გაგზავნა
    sendTelegramNotification(selectedDate, selectedTime, selectedActivity);

    nextStep(4);
}

// Telegram API-სთან დაკავშირება
function sendTelegramNotification(date, time, act) {
    const message = `🎉 **ახალი პაემანი დაიგეგმა!**\n\n📅 **თარიღი:** ${date}\n⏰ **დრო:** ${time}\n🎯 **გეგმა:** ${act}`;
    
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: "Markdown"
        })
    }).catch(err => console.error("Error sending message:", err));
}