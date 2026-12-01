import * as C from "./const.js"
import { openFilter, filterVirus } from "./filter.js";
import { readFile, openCard, closeVirus} from "./virus.js";


function init(){

    C.filterBtn.addEventListener("click", () => {
        openFilter();
    })
    
    readFile();

    C.overlay.addEventListener('click', (e) => {
    if (e.target === C.overlay) closeVirus();
    });

    document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeVirus();
    });

    C.checkbox.forEach(checkbox => {
        if(checkbox.checked){
            checkbox.checked = false;
        }
    })

    C.applyBtn.addEventListener("click", () => {
        filterVirus();
    })
}

init();