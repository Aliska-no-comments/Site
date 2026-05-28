let audio = document.getElementById('scand');
let btn = document.getElementById('scand_button');

function togglePlay() {
    if (audio.paused) {
        audio.play();
        btn.innerHTML = 'Пауза';
    } else {
        audio.pause();
        btn.innerHTML = 'Продолжить';
    }
}