const { mount } = owl;
import { Root } from "./contact.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

const env = { store: "" };
mount(Root, document.body, { dev: true, env });