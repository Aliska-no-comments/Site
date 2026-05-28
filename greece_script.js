function togglePlay() {
    var audio = document.getElementById('greece');
    var btn = document.getElementById('greece_button');
    if (audio.paused) {
        audio.play();
        btn.innerHTML = 'Пауза';
    } else {
        audio.pause();
        btn.innerHTML = 'Продолжить';
    }
}