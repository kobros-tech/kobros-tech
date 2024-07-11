const { Component, xml, useState, onWillStart } = owl;
import { TopHeaderContent } from "../Top_Header_Content/top_header_content.js";
import { Footer } from "../Footer/footer.js";
import { InnerHeader } from "../InnerHeader/inner_header.js";

import { Content6 } from "./Content6/content6.js";
import { Specification6 } from "./Specification6/specification6.js";
import { Content7 } from "./Content7/content7.js";
import { Content8 } from "./Content8/content8.js";
import { Team } from "./Team/team.js";

import { t } from "./main.js";

export class Root extends Component {
    static template = xml/* xml */ `
        <TopHeaderContent aboutIsActive="aboutIsActive"/>
        <InnerHeader>
            <t t-set-slot="title">
                About Us
            </t>
        </InnerHeader>

        <Content6/>
        <Specification6/>
        <Content7/>
        <Content8/>
        <Team/>

        <Footer success_message="alert.success_message"/>
    `

    static components = { 
        TopHeaderContent,
        InnerHeader,
        
        Content6,
        Specification6,
        Content7,
        Content8,
        Team,

        Footer,
    }

    aboutIsActive = true;

    setup() {
        this.alert = useState({});

        onWillStart(async () => {
            this.alert.success_message = await t("Thanks for subscribtion");
        })
    }
}

