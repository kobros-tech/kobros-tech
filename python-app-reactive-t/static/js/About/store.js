const { Component, mount, xml, useRef, onMounted, useState, reactive, useEnv } = owl;
import { Sections } from "./Content7/sections.js";


class Store {
    updateLang(newLang) {
        this.lang = newLang;
        document.documentElement.lang = this.lang;
    }

    storeSections = Sections.slice(0);

    checkInput(id) {
        id = Number(id);

        const uncheck_index = this.storeSections.findIndex((input) => input.checked === true);
        const check_index = this.storeSections.findIndex((section) => section.id === id);

        // toggle sections
        this.storeSections[uncheck_index].checked = false;
        this.storeSections[check_index].checked = true;

        let result = this.storeSections.map((section) => {
            let id = section.id;
            let checked = section.checked;
            return { id, checked };
        })
    }
}

export function useStore() {
    const env = useEnv();
    return useState(env.store);
}

export function createStore() {
    return reactive(new Store());
}