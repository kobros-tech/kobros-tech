const { mount, App, useState, reactive } = owl;
import { Root } from "./home.js";
import { createStore } from "./store.js";
import { getLang } from "../Translation/server_calls.js";
import { FR_Translations } from "./lt_fr.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

// Translations
const translations = {
    'Need help? Contact us via email': "Je suit",
    firewall: "bonjour",
};

const env = {
    store: createStore(),
};

// export const translateFn = reactive({});

async function setup() {

    const sessionLang = await getLang();

    let translateFn = {};

    console.log("LANGUAGE:", sessionLang);

    if (sessionLang === 'fr') {
            translateFn = (str) => {
                console.log("Translating:");
                console.log(str);

                return FR_Translations[str] || str;
            };
    }
    else {
        console.log("Not translating");
        translateFn = (str) => str;
    }

    const app = new App(Root, { dev: true, env, translateFn });
    app.mount(document.body);
}

setup();