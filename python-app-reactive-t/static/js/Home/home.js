const { Component, xml, onWillStart,useRef, onMounted, useState, useEnv } = owl;
import { TopHeaderContent } from "../Top_Header_Content/top_header_content.js";
import { W3lBannerSliderMain } from "./W3l_Banner_Slider_Main/w3l_banner_slider_main.js";
import { BriefSection6 } from "./Brief_Section_6/brief_section_6.js";
import { Specification6 } from "./Specification6/specification6.js";
import { Specification7 } from "./Specification7/specification7.js";
import { Counter6 } from "./Counter6/counter6.js";
import { Portfolio } from "./Portfolio/portfolio.js";
import { Counter7 } from "./Counter7/counter7.js";
import { Footer } from "../Footer/footer.js";
import { t } from "./main.js";


export class Root extends Component {
    static template = xml/* xml */ `
        <TopHeaderContent homeIsActive="homeIsActive"/>
        <W3lBannerSliderMain/>
        <BriefSection6/>
        <Specification6/>
        <Specification7/>
        <Counter6/>
        <Portfolio/>
        <Counter7/>
        <Footer success_message="alert.success_message"/>
    `

    static components = { 
        TopHeaderContent,
        W3lBannerSliderMain,
        BriefSection6,
        Specification6,
        Specification7,
        Counter6,
        Portfolio,
        Counter7,
        Footer,
    };

    homeIsActive = true;

    setup() {
        this.alert = useState({});

        onWillStart(async () => {
            this.alert.success_message = await t("Thanks for subscribtion");
        })
    }

}