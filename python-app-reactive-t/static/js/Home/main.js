const { mount, App, useState, reactive } = owl;
import { Root } from "./home.js";
import { createStore } from "./store.js";
import { getLang } from "../Translation/server_calls.js";
import { FR_Translations } from "./lt_fr.js";
import { useStore } from "../Translation/server_calls.js";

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