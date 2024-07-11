const { Component, xml, useState, onWillStart } = owl;
import { TopHeaderContent } from "../Top_Header_Content/top_header_content.js";
import { Footer } from "../Footer/footer.js";
import { InnerHeader } from "../InnerHeader/inner_header.js";

import { ServicesInBrief } from "./ServicesInBrief/services_in_brief.js";
import { Features } from "./Features/features.js";
import { Content6 } from "./Content6/content6.js";
import { Content7 } from "./Content7/content7.js";

import { t } from "./main.js";

export class Root extends Component {
    static template = xml/* xml */ `
        <TopHeaderContent servicesIsActive="servicesIsActive"/>
        <InnerHeader>
            <t t-set-slot="title">
                Services
            </t>
        </InnerHeader>

        <ServicesInBrief/>
        <Features/>
        <Content6/>
        <Content7/>

        <Footer success_message="alert.success_message"/>
    `

    static components = { 
        TopHeaderContent,
        InnerHeader,

        ServicesInBrief,
        Features,
        Content6,
        Content7,

        Footer,
    }

    servicesIsActive = true;

    setup() {
        this.alert = useState({});

        onWillStart(async () => {
            this.alert.success_message = await t("Thanks for subscribtion");
        })
    }
}

