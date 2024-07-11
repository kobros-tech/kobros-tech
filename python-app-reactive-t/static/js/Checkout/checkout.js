const { Component, xml, useState, onWillStart } = owl;
import { TopHeaderContent } from "../Top_Header_Content/top_header_content.js";
import { Footer } from "../Footer/footer.js";
import { InnerHeader } from "../InnerHeader/inner_header.js";

import { PaymentMethods } from "./PaymentMethods/payment_methods.js";

import { t } from "./main.js";

export class Root extends Component {
    static template = xml/* xml */ `
        <TopHeaderContent checkoutIsActive="checkoutIsActive"/>
        <InnerHeader>
            <t t-set-slot="title">
                Checkout
            </t>
        </InnerHeader>

        <PaymentMethods/>

        <Footer success_message="alert.success_message"/>
    `

    static components = { 
        TopHeaderContent,
        InnerHeader,

        PaymentMethods,

        Footer,
    }

    checkoutIsActive = true;

    setup() {
        this.alert = useState({});

        onWillStart(async () => {
            this.alert.success_message = await t("Thanks for subscribtion");
        })
    }
}

