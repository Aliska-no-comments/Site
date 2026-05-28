let audio = document.getElementById('shumer');
let btn = document.getElementById('shumer_button');

function togglePlay() {
    if (audio.paused) {
        audio.play();
        btn.innerHTML = 'Пауза';
    } else {
        audio.pause();
        btn.innerHTML = 'Продолжить';
    }
}