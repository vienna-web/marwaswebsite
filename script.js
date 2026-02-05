const messages = [
    "makda?",
    "wach makda mzn ?",
    "fakri mzyan?",
    "Pookie 3afak ...",
    "wa 4ir choufi wkan hhhh!",
    "If you say no, wlah la b9it dwit m3ak wlah...",
    "mab9itch 4adi ndwi m3ak bi mara ..",
    "biii maraaaaa..",
    "Ok fine, I will stop asking...",
    "Just kidding, gouli ah 3afak! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}