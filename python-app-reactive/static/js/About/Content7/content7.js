const { Component, xml, useState, markup } = owl;

const Sections = [
    {
        id: 1,
        title: "Development",
        content: markup(`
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
                    </div>
                </div>  
            </p>
        `),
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

class Section extends Component {
    static template = xml/* xml */ `
        <!-- section -->
        <section t-attf-id="content{{ props.data_obj.id }}" class="tab-content">
            <div class="row content12 align-items-center">
                <div class="col-lg-6 column">
                    <t t-slot="section_description"/>
                </div>
                <div class="col-lg-6 column">
                    <t t-slot="section_image"/>
                </div>
            </div>
        </section><!-- end of section -->
    `;
}

export class Content7 extends Component {
    static template = xml/* xml */ `
        <section class="w3l-content-12-main">
        	<!-- /content-6-section -->
	        <div class="content-12 text-left py-5">
		
                <!-- container -->
                <div class="container py-lg-5">
                    
			        <div class="content-info-tabs">
                        <input t-attf-id="tab{{ sections[0].id }}" type="radio" name="tabs" checked="true"/>
                        <label class="tabtle" t-attf-for="tab{{ sections[0].id }}"><t t-out="sections[0].title"/></label>

                        <input t-attf-id="tab{{ sections[1].id }}" type="radio" name="tabs"/>
                        <label class="tabtle" t-attf-for="tab{{ sections[1].id }}"><t t-out="sections[1].title"/></label>
                        
                        <input t-attf-id="tab{{ sections[2].id }}" type="radio" name="tabs"/>
                        <label class="tabtle" t-attf-for="tab{{ sections[2].id }}"><t t-out="sections[2].title"/></label>
                        
                        <input t-attf-id="tab{{ sections[3].id }}" type="radio" name="tabs" t-att-checked="sections[3].checked? 'true': ''"/>
                        <label class="tabtle" t-attf-for="tab{{ sections[3].id }}"><t t-out="sections[3].title"/></label>

                        <t t-foreach="sections" t-as="section" t-key="section.id">
                        
                            <Section data_obj="section">
                                <t t-set-slot="section_description">
                                    <t t-out="section.content"/>
                                </t>
                                <t t-set-slot="section_image">
                                    <img t-att-src="section.img_src" class="img-fluid" alt=""/>
                                </t>
                            </Section>
                    
                        </t>
                    </div>
		        
                </div><!-- end of container -->

	        </div>
        </section>    
    `

    sections = useState(Sections.slice(0));

    static components = {
        Section,
    }
}

