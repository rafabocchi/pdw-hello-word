let deferredPrompt;

const installBtn = document.getElementById('install-btn');
const appStatus = document.getElementById('app-status');

function checkDisplayMode(){
    const isStandAlone = window.matchMedia('(display-mode: standalone)').matches
    || window.navigation.isStandAlone
    || document.referrer.includes('android-app://');

    if(isStandAlone){
        appStatus.innerHTML = "<strong> Modo Standalone</strong";
        installBtn.style.display = "nome";
    }else{
        appStatus.innerHTML = "<strong> Modo Navegador</strong>";
    }
}

window.addEventListener('beforeinstallprompt', (event) =>{
    event.preventDefault();
    deferredPrompt = event;
    installBtn.style.display = 'inline-block'; 
})


installBtn.addEventListener('click', async ()=> {
     if(!deferredPrompt) return;

     deferredPrompt.prompt();

     const { outcome } = await deferredPrompt.userChoice;
     console.log('Escolha do usuário: ${outcome}');

     deferredPrompt = null;
     installBtn.style.display = "none";
})

window.addEventListener('DOMContentLoaded', checkDisplayMode);