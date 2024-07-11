const { mount, App } = owl;
import { Root } from "./home.js";
import { createStore } from "./store.js";
import { getLang } from "../Translation/server_calls.js";
import { FR_Translations } from "./lt_fr.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

const env = {
    store: createStore(),
};

// Translation function for dynamic string values
export async function t(str) {
    const sessionLang = await getLang();

    if (sessionLang === 'fr') {
        return FR_Translations[str] || str;
    }
    else {
        return str;
    }
}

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

    const app = new App(Root, { dev: true, env, translateFn, translatableAttributes: ["placeholder"] });
    app.mount(document.body);
}

setup();
