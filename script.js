document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    // 📅 ЗАНЯТЫЕ ДАТЫ
    const busyDates = [
        "2026-04-15",
        "2026-04-20",
        "2026-04-25"
    ];

    // ❌ проверка даты
    if (busyDates.includes(date)) {
        document.getElementById("message").textContent =
            "Эта дата уже занята 😢";
        return;
    }

    const message = `
💅 Новая запись
👤 Имя: ${name}
📞 Телефон: ${phone}
🛠 Услуга: ${service}
📅 Дата: ${date}
⏰ Время: ${time}
`;

    // 🔑 ВСТАВЬ СЮДА СВОИ ДАННЫЕ
    const token = "8508477993:AAGPl1puVHLcY9qhd7BSsH-taOSZUyRtDQE";
    const chat_id = "8282333202";

    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: chat_id,
            text: message
        })
    })
    .then(() => {
        document.getElementById("message").textContent =
            "Вы успешно записаны 💅";
    })
    .catch(() => {
        document.getElementById("message").textContent =
            "Ошибка отправки 😢";
    });
});