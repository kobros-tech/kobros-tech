const { mount } = owl;
import { Root } from "./home.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

async function getLang() {
    const response = await fetch("/get/lang");
    const data = await response.json();
    if (!data.lang) {
        throw new Error("Error while fetching session language");
    }
    console.log(data, typeof(data));
    return data.lang;
}

getLang();

const env = { store: "" };
mount(Root, document.body, { dev: true, env });