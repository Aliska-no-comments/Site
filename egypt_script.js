let audio = document.getElementById('egypt');
let btn = document.getElementById('egypt_button');

function togglePlay() {
    if (audio.paused) {
        audio.play();
        btn.innerHTML = 'Пауза';
    } else {
        audio.pause();
        btn.innerHTML = 'Продолжить';
    }
}