const { Component, xml, onWillStart, onWillPatch } = owl;
import { useStore, getLang, setLang } from "./server_calls.js";


export class Translation extends Component {
    static template = xml/* xml */ `
        <div class="btn-group dropdown">
            <button class="btn btn-sm btn-secondary btn-outline-secondary dropdown-toggle btn-hd" 
                role="button" id="dropdownMenuLink" 
                data-toggle="dropdown" aria-haspopup="true" 
                aria-expanded="false">
                <span class="fa fa-language"></span>
                <span class="text-capitalize ml-1" t-esc="store.lang"></span>
            </button>

            <div class="dropdown-menu dropdown-menu-sm-left" aria-labelledby="dropdownMenuLink">
                <a class="dropdown-item" type="button" data-lang="en" t-on-click="(ev) => this.setLang(ev)">En</a>
                <a class=" dropdown-item" type="button" data-lang="fr" t-on-click="(ev) => this.setLang(ev)">Fr</a>
                <!-- <a class=" dropdown-item" type="button" data-lang="ar" t-on-click="setLang">Ar</a> -->
            </div>
        </div>    
    `

    setup() {
        this.store = useStore();

        // onWillStart(async ()=> {
        //     const sessionLang = await getLang();

        //     console.log("sessionLang from translate:", sessionLang);

        //     this.store.updateLang(sessionLang);
        // });

        // onWillPatch(() => {
        //     console.log("Language is updated:", this.store.lang);
        // });
        
    }

    async setLang(ev) {        
        const newLang = ev.target.dataset.lang;
        const newSessionLang = await setLang(newLang);
        this.store.updateLang(newSessionLang);
        location.reload();
    }
}

