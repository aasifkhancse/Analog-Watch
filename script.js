const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

function updateClock() {
    const now = new Date();
    
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();
    
    const secondAngle = seconds * 6 + milliseconds * 0.006;
    const minuteAngle = minutes * 6 + seconds * 0.1;
    const hourAngle = hours * 30 + minutes * 0.5;
    
    secondHand.style.transform =
        `translateX(-50%) rotate(${secondAngle}deg)`;
    
    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteAngle}deg)`;
    
    hourHand.style.transform =
        `translateX(-50%) rotate(${hourAngle}deg)`;
}

setInterval(updateClock, 1000);
updateClock();