<section class="contact-us contactus-page" id="contactus-page">
    <div class="row">
        <div class="col-md-6 col-lg-3">
            <div class="solution-title"> <img loading="lazy" src="<?= base_url('public/website_assets/images/contact-details-bg.svg')?>" class="img-fluid" alt="Contact us background black">
                <h1>Contact Details</h1>
            </div>
        </div>
        <!-- Contact Info -->
        <div class="col-md-6 col-lg-4">
            <div class="contact-us-content">
                <div class="row">
                    <div class="col-sm-12">
                        <div class="contact-box location-box">
                            <p><strong>Dummy Company Pvt. Ltd.</strong><br>
                                123, Example Street,<br>
                                Business Tower, Floor 5,<br>
                                Sample City – 100001,<br>
                                Country.
                            </p>
                        </div>
                    </div>
                    <div class="col-sm-12">
                        <div class="contact-box call-box">
                            <p>
                                <a href="tel:+91-00000000" class="red mobileNumber">+91-00000000</a><br>
                                <a href="tel:+1-00000000" class="red mobileNumber">+1-00000000</a>
                            </p>
                        </div>
                    </div>
                    <div class="col-sm-12">
                        <div class="contact-box email-box">
                            <p><a href="mailto:info@dummycompany.com">info@dummycompany.com</a></p>
                        </div>
                        <div class="contact-box skype-box">
                            <p>dummy.skype</p>
                        </div>
                        <div class="contact-box gtalk-box">
                            <p>dummy.chat@gmail.com</p>
                        </div>
                        <div class="contact-box whatsapp-box">
                            <p><a href="https://api.whatsapp.com/send?phone=910000000000">+91-00000000</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-md-6 col-lg-5">
            <div class="contact-us-content">
                <form method="post" name="oepl-contact-form" id="oepl-contact-form">
                    <div class="message-response"></div>

                    <div class="contact-form">
                        <div class="row">
                            <div class="col-md-12">
                                <input type="text" class="form-control custom-textbox oepl_required_field" name="contact_name" id="contact_name" placeholder="Your Name *" value="" required="">
                            </div>
                            <div class="col-md-12">
                                <input type="text" class="form-control custom-textbox oepl_required_field" name="contact_email" id="contact_email" placeholder="Your Email *" value="" required="">
                            </div>
                            <div class="col-md-12">
                                <input type="text" class="form-control custom-textbox oepl_required_field" name="contact_subject" id="contact_subject" placeholder="Your Subject *" value="" required="">
                            </div>
                            <div class="col-md-12">
                                <input type="text" class="form-control custom-textbox" name="instance_messenger_id" id="instance_messenger_id" placeholder="Instance Messenger ID" value="">
                            </div>
                            <div class="col-sm-12">
                                <textarea class="form-control custom-textbox custom-textarea oepl_required_field" name="contact_message" id="contact_message" placeholder="Your Message *" required=""></textarea>
                            </div>
                            <div class="col-sm-6">
                                <button type="button" class="contact-btn button6 oepl_contact_btn">Submit</button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
</section>