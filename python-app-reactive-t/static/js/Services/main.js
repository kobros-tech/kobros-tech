const { mount } = owl;
import { Root } from "./services.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

const env = { store: "" };
mount(Root, document.body, { dev: true, env });