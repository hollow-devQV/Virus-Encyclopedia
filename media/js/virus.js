import { loadVirus } from "./load.js";
import * as C from "./const.js";

export function fetchViruses() {
  return fetch('media/json/viruses.json').then(response => response.json());
}

export function readFile(){
    return fetchViruses().then(data => loadVirus(data) )
}

export function getVirusByName(name) {
  return fetchViruses().then(data => data.find(virus => virus.id === name));
}

export function openCard(clicked){
    const index = clicked.getAttribute("data-index")

    
    getVirusByName(index).then(virus => {
        C.virusRead.insertAdjacentHTML("beforeend", `
                    
                    <div class="modal read" id="virus-modal">
                        <header class="readHeader">
                            <h1>${virus.name}</h1>
                            <h3>${virus.year}</h3>
                        </header>
                        <div class="readBody">
                            <div class="virusTextOpen">
                                ${virus.text.map(regel => `<p>${regel}</p>`).join("")}
                            </div>
                            <div class="tags">
                                ${virus.tags.map(tag => `<span class="tag" data-index="tag-${tag}">${tag}</span>`).join("")}
                            </div>
                        </div>
                    </div>
                    `)
        
    });
    
    C.overlay.classList.remove('hidden');
    
    
}

export function closeVirus() {
  C.overlay.classList.add('hidden');

  C.virusRead.innerHTML = `
  ...
`;
}