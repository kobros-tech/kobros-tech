const { markup, Component, xml, onWillStart, useState } = owl;
import { t } from "../main.js";

const Contents1 = [
    { id: 0, text: "Python, Javascript, Code Development", },
    { id: 1, text: "As our frameworks that we use in our services include:", },
    { id: 2, text: "These powerful frameworks use Python, so that it is best suitable for business data management.", },
    { id: 3, text: "Services that we provide include building:", },
    { id: 4, text: "reactive websites", },
    { id: 5, text: "bloging apps", },
    { id: 6, text: "ERP Systems", },
    { id: 7, text: "API serving Apps", },
    { id: 8, text: "Data Analysis Apps", },
    { id: 9, text: "Mailing servers Apps", },
];

const Contents2 = [
    { id: 0, text: "Linux OS Administration for:", },
    { id: 1, text: "Web Services", },
    { id: 2, text: "Mailing services", },
    { id: 3, text: "Networking", },
    { id: 4, text: "Cybersecurity", },
    { id: 5, text: "For Linux being the dominant operating system used on the cloud, we take administration of this system seriously.", },
    { id: 6, text: "Also, as Linux represets the first seed in the Open Source field, almost all our technology services are best running on Linux; That's because we use and develop Open Source projects in an economic way.", },
];

const Contents3 = [
    { id: 0, text: "Always Ready", },
    { id: 1, text: "We are always available to serve our customers needs and fix their urgent issues.", },
];

const Contents4 = [
    { id: 0, text: "Inoovation is done by Entrepreneurs", },
    { id: 1, text: "Have the briiliant idea, and share it with us, and it will become reality.", },
];

export class Section1 extends Component {

    static template = xml/* xml */ `
        <h6 class="content-heading">
        <t t-out="contents[0].text"/>
        </h6>
        <p class="content-para">
            <t t-out="contents[1].text"/>
        </p>
        <p class="p-very-small">
            <span class="mr-4"><span>⚡ </span>Django</span>
            <span class="mr-4"><span>⚡ </span>Flask</span>
            <span class="mr-4"><span>⚡ </span>Odoo</span>
        </p>
        <p class="content-para"><t t-out="contents[2].text"/></p>
        <p class="content-para">
            <t t-out="contents[3].text"/>
        </p>
        <p class="p-very-small">
            <div class="row">
                <div class="col-lg-6 column">
                    <span class="mr-4"><span>🌐 </span><t t-out="contents[4].text"/></span><br/>
                    <span class="mr-4"><span>📝 </span><t t-out="contents[5].text"/></span><br/>
                    <span class="mr-4"><span>💼 </span><t t-out="contents[6].text"/></span><br/>
                </div>
                <div class="col-lg-6 column">
                    <span class="mr-4"><span>💱 </span><t t-out="contents[7].text"/></span><br/>
                    <span class="mr-4"><span>📉 </span><t t-out="contents[8].text"/></span><br/>
                    <span class="mr-4"><span>📨 </span><t t-out="contents[9].text"/></span><br/>
                </div>
            </div>  
        </p>
    `;

    contents = useState(Contents1.slice(0));

    setup(){
        onWillStart(async () => {
            // Translate categories 
            this.contents.map(async (c) => {
                c.text = await t(c.text);
            });
        });
    }
}

export class Section2 extends Component {
    static template = xml/* xml */ `
        <h6 class="content-heading"><t t-out="contents[0].text"/></h6>
        <h7>
            <br/><span>🔹 </span><t t-out="contents[1].text"/>
            <br/><span>🔹 </span><t t-out="contents[2].text"/>
            <br/><span>🔹 </span><t t-out="contents[3].text"/>
            <br/><span>🔹 </span><t t-out="contents[4].text"/>
        </h7>
        <p class="content-para">
            <t t-out="contents[5].text"/>
        </p>
        <p class="content-para">
            <t t-out="contents[6].text"/>
        </p>
    `;

    contents = useState(Contents2.slice(0));

    setup(){
        onWillStart(async () => {
            // Translate categories 
            this.contents.map(async (c) => {
                c.text = await t(c.text);
            });
        });
    }
}

export class Section3 extends Component {
    static template = xml/* xml */ `
        <h6 class="content-heading"><t t-out="contents[0].text"/></h6>
        <p class="content-para">
            <t t-out="contents[1].text"/>
        </p> 
    `;

    contents = useState(Contents3.slice(0));

    setup(){
        onWillStart(async () => {
            // Translate categories 
            this.contents.map(async (c) => {
                c.text = await t(c.text);
            });
        });
    }
}

export class Section4 extends Component {
    static template = xml/* xml */ `
        <h6 class="content-heading"><t t-out="contents[0].text"/></h6>
        <p class="content-para">
            <t t-out="contents[1].text"/>
        </p>
    `;

    contents = useState(Contents4.slice(0));

    setup(){
        onWillStart(async () => {
            // Translate categories 
            this.contents.map(async (c) => {
                c.text = await t(c.text);
            });
        });
    }
}

export let Sections = [
    {
        id: 1,
        title: "Development",
        img_src: "static/images/code_development.jpg",
        checked: true,
    },
    {
        id: 2,
        title: "Cloud Server Administration",
        img_src: "static/images/cloud_server_administration.jpeg",
        checked: false,
    },
    {
        id: 3,
        title: "Fast Support",
        img_src: "static/images/fast_support.png",
        checked: false,
    },
    {
        id: 4,
        title: "Our Innovation",
        img_src: "static/images/innovation.jpeg",
        checked: false,
    },
]

