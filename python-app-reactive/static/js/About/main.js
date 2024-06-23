const { mount } = owl;
import { Root } from "./about.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

const env = { store: "" };
mount(Root, document.body, { dev: true, env });