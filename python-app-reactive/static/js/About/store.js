const { Component, mount, xml, useRef, onMounted, useState, reactive, useEnv } = owl;
import { Sections } from "./Content7/sections.js";


class Store {
    storeSections = Sections.slice(0);

    checkInput(id) {
        id = Number(id);

        console.log("Will Check Input with ID:", id);

        const uncheck_index = this.storeSections.findIndex((input) => input.checked === true);
        const check_index = this.storeSections.findIndex((section) => section.id === id);

        console.log("Will Uncheck Input with ID:", this.storeSections[uncheck_index].id);

        this.storeSections[uncheck_index].checked = false;
        this.storeSections[check_index].checked = true;

        let result = this.storeSections.map((section) => {
            let id = section.id;
            let checked = section.checked;
            return { id, checked };
        })

        console.log(result);
        console.log(this.storeSections[uncheck_index].checked);

        console.log("uncheck_index", uncheck_index, "check_index", check_index);
    }
}

export function useStore() {
    const env = useEnv();
    return useState(env.store);
}

export function createStore() {
    return reactive(new Store());
}