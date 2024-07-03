const { useState, reactive } = owl;


class Store {
    lang = "zxx";

    updateLang(newLang) {
        this.lang = newLang;
        document.documentElement.lang = this.lang;
    }
}


export function createStore() {
    
    const allStore = reactive(new Store());

    return allStore;
}
