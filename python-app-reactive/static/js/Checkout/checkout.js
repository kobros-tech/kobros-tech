const { Component, xml } = owl;
import { TopHeaderContent } from "../Top_Header_Content/top_header_content.js";
import { Footer } from "../Footer/footer.js";
import { InnerHeader } from "../InnerHeader/inner_header.js";

import { PaymentMethods } from "./PaymentMethods/payment_methods.js";

export class Root extends Component {
    static template = xml/* xml */ `
        <TopHeaderContent checkoutIsActive="checkoutIsActive"/>
        <InnerHeader>
            <t t-set-slot="title">
                Checkout
            </t>
        </InnerHeader>

        <PaymentMethods/>

        <Footer/>
    `

    static components = { 
        TopHeaderContent,
        InnerHeader,

        PaymentMethods,

        Footer,
    }

    checkoutIsActive = true;
}

