// const TASK_NAME = document.getElementById(`task_title`).value;
// const DEV_NAME = document.getElementById(`dev_name`).value;
// const DEAD_LINE = document.getElementById(`dead_line`).valueAsDate;
// const CHECKBOX = document.getElementById(`urgent`).checked;
// const TASKS_TABLE = document.getElementById(`tasks_table`);

// RECUPERER MES ELEMENTS HTML
const SUBMIT_BTN = document.getElementById(`submit_btn`);
const RECENT_BTN = document.getElementById(`recent`);
const OLD_BTN = document.getElementById(`old`);
const TASKS_TABLE = document.getElementById(`tasks_table`);

// CREER TABLEAU VIDE DANS LEQUEL JE VAIS ENVOYER CHAQUE LIGNE ENCODEE
let myArray = [];

// DEFINIR UN COMPORTEMENT AU CLICK SUR LE BOUTON "AJOUTER LA TACHE"
SUBMIT_BTN.onclick = () => {

    const TASK_NAME = document.getElementById(`task_title`);
    const DEV_NAME = document.getElementById(`dev_name`).value;
    const DEAD_LINE = document.getElementById(`dead_line`).valueAsDate;
    const CHECKBOX = document.getElementById(`urgent`).checked;

    // CREER UN OBJET QUI SERA ENVOYE DANS MON TABLEAU
    const OBJ = {name: TASK_NAME.value, dev: DEV_NAME, dl: DEAD_LINE, imp: CHECKBOX}
    myArray.push(OBJ);
    console.log(myArray);
    add_line(OBJ);

    // REMETTRE MON INPUT VIDE A CHAQUE AJOUT
    TASK_NAME.value = ``;
}

// TRIER LES LIGNES > VOIR LES PLUS RECENTES
RECENT_BTN.onclick = () => {
    myArray.sort((t1, t2) => t1.dl > t2.dl);
    TASKS_TABLE.innerHTML = '';

    for(let OBJ of myArray) {
        add_line(OBJ);
    };
};

// TRIER LES LIGNES > VOIR LES PLUS LOINTAINES
OLD_BTN.onclick = () => {
    myArray.sort((t1, t2) => t1.dl < t2.dl);
    TASKS_TABLE.innerHTML = '';

    for (let OBJ of myArray) {
        add_line(OBJ);
    };
};

// FONCTION QUI CREE LA LIGNE ET LES CELLULES DE MON TABLEAU ET LES AJOUTE A MA LIGNE
function add_line(OBJ) {
    const TR = document.createElement(`tr`);
    TASKS_TABLE.append(TR);

    const TD1 = document.createElement(`td`);
    TD1.append(OBJ.name);

    const TD2 = document.createElement(`td`);
    TD2.append(OBJ.dev);

    // OBTENIR LA DATE DANS UN FORMAT SIMPLIFIE
    const TD3 = document.createElement(`td`);
    TD3.append(OBJ.dl.toLocaleDateString());

    // CREER LE BOUTON SUPPRIMER
    const TD4 = document.createElement(`td`);
    const BTN_DELETTE = document.createElement(`button`);
    BTN_DELETTE.innerText = `Supprimer`;
    TD4.append(BTN_DELETTE);

    // SUPPRIMER L'ELEMENT DANS MON TABLEAU VISIBLE
    BTN_DELETTE.onclick = () => {
    TR.remove();

    // SUPPRIMER L'OBJET DE MON TABLEAU myArray
    const INDEX = myArray.indexOf(OBJ);
    if (INDEX !== -1) {
        myArray.splice(INDEX, 1);
    };
};

    // SI LA CHECKBOX EST COCHEE, AJOUTER UNE CLASSE
    TR.append(TD1, TD2, TD3, TD4);
    if (OBJ.imp) {
        TR.classList.add(`red_style`);
    };
};