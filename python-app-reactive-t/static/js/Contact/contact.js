const { Component, xml, useState, onWillStart } = owl;
import { TopHeaderContent } from "../Top_Header_Content/top_header_content.js";
import { Footer } from "../Footer/footer.js";
import { InnerHeader } from "../InnerHeader/inner_header.js";

import { ContactForm } from "./ContactForm/contact_form.js";
import { ContactPeople } from "./ContactPeople/contact_people.js";

import { t } from "./main.js";

export class Root extends Component {
    static template = xml/* xml */ `
        <TopHeaderContent contactIsActive="contactIsActive"/>
        <InnerHeader>
            <t t-set-slot="title">
                Contact
            </t>
        </InnerHeader>

        <ContactForm/>
        <ContactPeople/>

        <Footer success_message="alert.success_message"/>
    `

    static components = { 
        TopHeaderContent,
        InnerHeader,

        ContactForm,
        ContactPeople,

        Footer,
    }

    contactIsActive = true;

    setup() {
        this.alert = useState({});

        onWillStart(async () => {
            this.alert.success_message = await t("Thanks for subscribtion");
        })
    }
}

