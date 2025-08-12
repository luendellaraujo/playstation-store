// Pega o elemento da lista do menu (a <ul>) lá do HTML pelo seu ID e guarda numa variável chamada menuList
const menuList = document.getElementById('menu-list')

// Define a altura máxima inicial do menu como 0, para que ele comece escondido
menuList.style.maxHeight = "0px"

// Cria a função que vai ser chamada quando alguém clicar no ícone de menu
function showMenu() {
    // Verifica se a altura máxima do menu é "0px", ou seja, se ele está escondido
    if (menuList.style.maxHeight == "0px") {
        // Se estiver escondido, muda a altura máxima para "120px" para ele aparecer e mostrar os links
        menuList.style.maxHeight = "120px"
    } else {
        // Se não estiver escondido (ou seja, se já estiver aparecendo), volta a altura máxima para "0px" para esconder ele de novo
        menuList.style.maxHeight = "0px"
    }
}