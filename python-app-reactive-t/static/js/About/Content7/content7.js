const { Component, xml, onWillStart, } = owl;
import { useStore } from "../store.js";
import { t } from "../main.js";
import { Section1, Section2, Section3, Section4 } from "./sections.js";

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
                    
			        <div id="content_container" class="content-info-tabs">
                        
                        <t t-foreach="sections" t-as="section" t-key="section.id">
                            <input t-attf-id="tab{{ section.id }}" type="radio" name="tabs"
                                t-att-data-input_id="section.id" t-on-click="clickedInput" t-att-checked="section.checked? 'true': ''"/>
                            <label class="tabtle" t-attf-for="tab{{ section.id }}"><t t-out="section.title"/></label>
                        </t>

                        <t t-foreach="sections" t-as="section" t-key="section.id">
                            <Section data_obj="section" t-if="section.checked === true">
                                <t t-set-slot="section_description">
                                    <t t-if="section.id === 1">
                                        <Section1/>
                                    </t>
                                    <t t-if="section.id === 2">
                                        <Section2/>
                                    </t>
                                    <t t-if="section.id === 3">
                                        <Section3/>
                                    </t>
                                    <t t-if="section.id === 4">
                                        <Section4/>
                                    </t>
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
        Section1,
        Section2,
        Section3,
        Section4,
    }

    setup() {
        this.store = useStore();
        this.sections = this.store.storeSections;

        onWillStart(async () => {
            // Translate categories 
            this.sections.map(async (s) => {
                s.title = await t(s.title);
            });
        });

    }

    clickedInput(ev) {
        let id = ev.target.dataset.input_id;
        this.store.checkInput(id);
    }
}

