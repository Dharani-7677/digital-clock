function pad(n) {
    return String(n).padStart(2, "0");
}

function updateClock() {
    const now = new Date();

    let hrs = now.getHours();
    let mins = now.getMinutes();
    let secs = now.getSeconds();

    let ampm = hrs >= 12 ? "PM" : "AM";

    hrs = hrs % 12;
    hrs = hrs ? hrs : 12;

    const timeStr = `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;

    const weekDay = now.toLocaleString("en-US", { weekday: "long" });
    const month = now.toLocaleString("en-US", { month: "long" });
    const date = now.getDate();
    const year = now.getFullYear();

    const dateStr = `${weekDay}, ${month} ${date}, ${year}`;

    document.getElementById("time").textContent = timeStr;
    document.getElementById("ampm").textContent = ampm;
    document.getElementById("date").textContent = dateStr;
}

function startClock() {
    updateClock();

    const now = new Date();
    const ms = now.getMilliseconds();
    const wait = 1000 - ms;

    setTimeout(() => {
        updateClock();
        setInterval(updateClock, 1000);
    }, wait);
}

document.addEventListener("DOMContentLoaded", startClock);
