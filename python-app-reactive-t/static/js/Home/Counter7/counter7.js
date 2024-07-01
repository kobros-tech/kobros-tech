const { Component, xml } = owl;

export class Counter7 extends Component {
    static template = xml/* xml */ `
        <section class="w3l-progress-6">
	        <!-- /counter-6-->
	        <div class="progress-66-info py-5">
		        
                <!-- container -->
                <div class="container py-lg-5">
			        <div class="counter-grids-info row">
                        <div class="counter-gd col-lg-6 offset-lg-6">
                            <label>Welcome On Board</label>
                            <h4>Join Our user Family</h4>
                            <p>We are looking forward to dealing with you, and we are keen on providing the best to our best users.</p>
                            <div class="bars-main-info mt-lg-5 mt-4">
                                <div class="progress-info mb-4">
                                    <h6 class="progress-tittle">Activity Level</h6>
                                    <div class="progress">
                                        <div class="progress-bar progress-bar-striped" role="progressbar" style="width: 90%" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100">
                                        </div>
                                    </div>
                                </div>
                                <div class="progress-info mb-4">
                                    <h6 class="progress-tittle">Satisfaction</h6>
                                    <div class="progress">
                                        <div class="progress-bar progress-bar-striped" role="progressbar" style="width: 95%" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div><!-- end of container -->
            </div>
        </section>

        <section class="w3l-customers-6">
        </section>
    `
}

