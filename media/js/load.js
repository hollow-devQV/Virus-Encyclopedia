import * as C from "./const.js"
import { openCard } from "./virus.js";

export async function loadVirus(data){
    C.virusPlacement.innerHTML= ``
        data.forEach(element => {
            C.virusPlacement.insertAdjacentHTML("beforeend", `
                
                <div class="virus" data-index="${element.id}">
                    <h1>${element.name}</h1>
                    <h3>${element.year}</h3>
                    <div class="virusText">
                        ${element.text[0]}
                    </div>
                    ${element.tags.map(tag => `<span class="tag" data-index="tag-${tag}">${tag}</span>`).join("")}
                </div>
                `)
        });
        const virusCards = document.querySelectorAll(".virus");
        virusCards.forEach(card => {
            card.addEventListener("click", () => {
                openCard( card);
            });
        });
}

export function loadFilteredVirus(data){
    C.virusPlacement.innerHTML= ``
    console.log(data)

    data.forEach(element => {
            C.virusPlacement.insertAdjacentHTML("beforeend", `
                
                <div class="virus" data-index="${element.id}">
                    <h1>${element.name}</h1>
                    <h3>${element.year}</h3>
                    <div class="virusText">
                        ${element.text[0]}
                    </div>
                    ${element.tags.map(tag => `<span class="tag" data-index="tag-${tag}">${tag}</span>`).join("")}
                </div>
                `)
            
        });

    const virusCards = document.querySelectorAll(".virus");
            virusCards.forEach(card => {
                card.addEventListener("click", () => {
                    openCard( card);
                });
            });
}