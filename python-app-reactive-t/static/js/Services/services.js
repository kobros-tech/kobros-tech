const { Component, xml } = owl;
import { TopHeaderContent } from "../Top_Header_Content/top_header_content.js";
import { Footer } from "../Footer/footer.js";
import { InnerHeader } from "../InnerHeader/inner_header.js";

import { ServicesInBrief } from "./ServicesInBrief/services_in_brief.js";
import { Features } from "./Features/features.js";
import { Content6 } from "./Content6/content6.js";
import { Content7 } from "./Content7/content7.js";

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

        <Footer/>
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
}

