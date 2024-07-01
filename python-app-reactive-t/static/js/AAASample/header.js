const { Component, xml } = owl;
import { TopHeaderContent } from "../Top_Header_Content/top_header_content.js";
import { Footer } from "../Footer/footer.js";

export class Root extends Component {
    static template = xml/* xml */ `
        <TopHeaderContent homeIsActive="homeIsActive"/>
        <Footer/>
    `

    static components = { 
        TopHeaderContent,
        Footer,
    }

    homeIsActive = true;
}

