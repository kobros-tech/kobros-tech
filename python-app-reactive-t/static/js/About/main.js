const { mount, App } = owl;
import { Root } from "./about.js";
import { createStore } from "./store.js";
import { getLang } from "../Translation/server_calls.js";
import { FR_Translations } from "./lt_fr.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

// Translation function for dynamic string values
export async function t(str) {
    const sessionLang = await getLang();

    if (sessionLang === 'fr') {
        // console.log("translating", str);
        return FR_Translations[str] || str;
    }
    else {
        return str;
    }
}

const env = { 
    store: createStore(),
};

async function setup() {

    const sessionLang = await getLang();
    env.store.updateLang(sessionLang);
    
    let translateFn = {};

    if (sessionLang === 'fr') {
            translateFn = (str) => {
                // console.log("Translating:");
                // console.log(str);

                return FR_Translations[str] || str;
            };
    }
    else {
        translateFn = (str) => str;
    }

    const app = new App(Root, { dev: true, env, translateFn });
    app.mount(document.body);
}

setup();

// mount(Root, document.body, { dev: true, env });