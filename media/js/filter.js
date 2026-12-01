import * as C from "./const.js"
import { readFile, fetchViruses } from "./virus.js";
import { loadFilteredVirus } from "./load.js";


export function openFilter(){
    let classes = C.options.style.display;

    
    if(classes == "grid"){
        C.options.style.display = "none";
    } else {
        C.options.style.display = "grid"
    }
}

export function filterApply(){
    let filters = [];
    C.checkbox.forEach(checkbox => {
        if(checkbox.checked){
            filters.push(checkbox.value);
            console.log(filters);
        }
    })

    return filters;
}

export function filterVirus(){
    let filterLength = 0;
    
    C.checkbox.forEach(checkbox => {
        if(checkbox.checked){
            filterLength++
        }
    })

    console.log(filterLength)

    if(filterLength === 0){
        readFile();
        return
    }

    let filters = filterApply();

    fetchViruses().then(viruses => {
        let gefilterd = [];

        viruses.forEach(virus => {
            let heeftTag = false;

            filters.forEach(filter => {
                if(virus.tags.includes(filter)){
                    heeftTag = true;
                }
            })

            if(heeftTag){
                gefilterd.push(virus);
            }
        })

        console.log(gefilterd);
        loadFilteredVirus(gefilterd)
    })
    
}