let audio = document.getElementById('india');
let btn = document.getElementById('india_button');

function togglePlay() {
    if (audio.paused) {
        audio.play();
        btn.innerHTML = 'Пауза';
    } else {
        audio.pause();
        btn.innerHTML = 'Продолжить';
    }
}