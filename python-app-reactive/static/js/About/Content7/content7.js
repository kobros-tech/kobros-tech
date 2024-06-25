const { Component, xml, useState, markup } = owl;
import { useStore } from "../store.js";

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
                        
                        <input t-attf-id="tab{{ sections[3].id }}" t-att-data-input_id="sections[0].id" t-on-click="clickedInput" type="radio" name="tabs" t-att-checked="sections[3].checked? 'true': ''"/>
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
    
    static components = {
        Section,
    }

    setup() {
        this.store = useStore();
        this.sections = this.store.storeSections;
    }

    clickedInput(ev) {
        let id = ev.target.dataset.input_id;
        this.store.checkInput(id);
    }
}

