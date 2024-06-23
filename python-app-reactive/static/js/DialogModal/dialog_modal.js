const { Component, xml } = owl;

export class DialogModal extends Component {
    static template = xml/* xml */ `
        <!-- modal -->
        <div t-attf-class="modal fade dialog_modal_component_{{ props.data_obj.id }}" tabindex="-1" role="dialog" aria-labelledby="myExtraLargeModalLabel" aria-hidden="true">

            <!-- modal dialog -->
            <div class="modal-dialog modal-lg">
                
                <div class="modal-content">
                    
                    <!-- modal header -->
                    <div class="modal-header">

                        <t t-slot="dialog_header"/>

                        <button id="small_button_close" aria-label="Close" data-dismiss="modal" class="close" type="button"><span aria-hidden="true">×</span></button>
                    </div><!-- end of modal header -->

                    <!-- modal body -->
                    <div class="modal-body">
                        
                        <t t-slot="dialog_body"/>
                        
                    </div><!-- end of modal body -->
                
                    <!-- modal footer -->
                    <!-- <div class="modal-footer">
                    </div> -->
                </div>

            </div><!-- end of modal dialog -->

        </div><!-- end of modal -->    
    `
    
    // static props = {
    //     data_obj: { 
    //         type: Object, 
    //         id: {
    //             type: Number,
    //         },
    //     },
    //     slots: { type: Object, optional: true, }
    // }
}

