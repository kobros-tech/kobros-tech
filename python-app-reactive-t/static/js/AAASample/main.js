const { mount } = owl;
import { Root } from "./home.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

const env = { store: "" };
mount(Root, document.body, { dev: true, env });