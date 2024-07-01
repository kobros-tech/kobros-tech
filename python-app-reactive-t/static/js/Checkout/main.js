const { mount } = owl;
import { Root } from "./checkout.js";

// -------------------------------------------------------------------------
// Setup
// -------------------------------------------------------------------------

const env = { store: "" };
mount(Root, document.body, { dev: true, env });