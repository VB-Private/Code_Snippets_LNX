const btn = document.getElementById('btn')
const container = document.getElementById('container')

btn.addEventListener('click', () => {
    createNotification()

})

function createNotification() {
    const notif = document.createElement('div')
    notif.classList.add('toast');

    container.appendChild(notif);

    notif.innerText = 'WOW! You can read'

    setTimeout(() => {
        notif.classList.add('show')
    }, 10);

    setTimeout(() => {
        notif.classList.remove('show');
        notif.remove();
    }, 3000)

}    