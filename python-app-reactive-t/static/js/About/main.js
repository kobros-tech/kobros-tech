const { mount } = owl;
import { Root } from "./about.js";
import { createStore } from "./store.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

const env = { 
    store: createStore(),
};

mount(Root, document.body, { dev: true, env });