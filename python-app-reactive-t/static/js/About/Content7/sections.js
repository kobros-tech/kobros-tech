const { markup, Component, xml, } = owl;

class Section1 extends Component {
    static template = xml/* xml */ ``;
}

export class Section2 extends Component {
    static template = xml/* xml */ `
        <h6 class="content-heading">Python, Javascript, Code Development</h6>
        <p class="content-para" style="font-size: 22px">
            As our frameworks that we use in our services include:
        </p>
        <p style="font-size: 18px">
            <span class="mr-4">⚡ Django</span>
            <span class="mr-4">⚡ Flask</span>
            <span class="mr-4">⚡ Odoo</span>
        </p>
        <p class="content-para" style="font-size: 22px">These powerful frameworks use Python, so that it is best suitable for business data management.</p>
        <p class="content-para" style="font-size: 22px">
            Services that we provide include building: 
        </p>
        <p style="font-size: 18px">
            <div class="row">
                <div class="col-lg-6 column">
                    <span class="mr-4">🌐 reactive websites</span><br/>
                    <span class="mr-4">📝 bloging apps</span><br/>
                    <span class="mr-4">💼 ERP Systems</span><br/>
                </div>
                <div class="col-lg-6 column">
                    <span class="mr-4">💱 API serving Apps</span><br/>
                    <span class="mr-4">📉 Data Analysis Apps</span><br/>
                    <span class="mr-4">📨 Mailing servers Apps</span><br/>
                </div>
            </div>  
        </p>
    `;
}

export let Sections = [
    {
        id: 1,
        title: "Development",
        content: Section2,
        img_src: "static/images/code_development.jpg",
        checked: true,
    },
    {
        id: 2,
        title: "Cloud Server Administration",
        content: markup(`
            <h6 class="content-heading">
                Linux OS Administration for:
            </h6>
            <h7>
                <br/>🔹 Web Services 
                <br/>🔹 Mailing services 
                <br/>🔹 Networking 
                <br/>🔹 Cybersecurity
            </h7>
            <p class="content-para" style="font-size: 22px">
                For Linux being the dominant operating system used on the cloud, we take administration of this system seriously.
            </p>
            <p class="content-para" style="font-size: 22px">
                Also, as Linux represets the first seed in the Open Source field, almost all our technology services are best running on Linux; 
                That's because we use and develop Open Source projects in an economic way.
            </p>
        `),
        img_src: "static/images/cloud_server_administration.jpeg",
        checked: false,
    },
    {
        id: 3,
        title: "Fast Support",
        content: markup(`
            <h6 class="content-heading">Always Ready</h6>
            <p class="content-para" style="font-size: 22px">
                We are always available to serve our customers needs and fix their urgent issues.
            </p>    
        `),
        img_src: "static/images/fast_support.png",
        checked: false,
    },
    {
        id: 4,
        title: "Our Innovation",
        content: markup(`
            <h6 class="content-heading">Inoovation is done by Entrepreneurs</h6>
            <p class="content-para" style="font-size: 22px">
                Have the briiliant idea, and share it with us,<br/> and it will become reality.
            </p>    
        `),
        img_src: "static/images/innovation.jpeg",
        checked: false,
    },
]

