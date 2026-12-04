function toggleMode() {
    const html = document.documentElement
    const img = document.querySelector("#profile img");

    // if(html.classList.contains('light')){  Se, na lista de classes da tag html houver light
    //     html.classList.remove('light');  se tem, remove
    // }
    // else{
    //     html.classList.add('light');  se não tem, adiciona
    // }

    // A função toggle já faz isso
    html.classList.toggle('light'); 

    if(html.classList.contains('light')){
        img.setAttribute('src','./assets/avatar-light.png');
    } else {
        img.setAttribute('src','./assets/avatar.png')
    }
}
