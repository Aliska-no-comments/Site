let audio = document.getElementById('japan');
let btn = document.getElementById('japan_button');

function togglePlay() {
    if (audio.paused) {
        audio.play();
        btn.innerHTML = 'Пауза';
    } else {
        audio.pause();
        btn.innerHTML = 'Продолжить';
    }
}