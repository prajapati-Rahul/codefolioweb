<section class="home-banner innner-banner pl-3">
    <div class="row align-items-center">
        <div class="col-md-7">
            <div class="banner-content">
                <h1>Career</h1>
                <h6>As a part of our expansion plan, we are looking for talented candidates matching the following requirements.</h6>
                <ul class="banner-list text-color-blk">
                    <li>PHP Developer (Minimum 1 year experience)</li>
                    <li>WordPress Developer (Minimum 3 months experience)</li>
                    <li>SuiteCRM developer (Minimum 3 months experience)</li>
                </ul>
            </div>
        </div>
        <div class="col-md-5">
            <div class="innerpage-banner-img"><img loading="lazy" src="<?= base_url('public/website_assets/images/career.svg')?>" class="img-fluid innerpage-banner-img" alt="Career opportunities illustration"></div>
        </div>
    </div>
</section>
<form method="post" id="oepl_career_form" name="oepl_career_form" enctype="multipart/form-data">
    <section class="technology-setup contact-us career" id="technology-setup">
        <div class="row reverse-col-mobile">

            <div class="col-md-9 contact-us-content">
                <div class="contact-form">
                    <div class="row">
                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox oepl_required_field" name="contact_name" id="contact_name" placeholder="Your Name *" value="">
                        </div>
                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox oepl_required_field" name="contact_email" id="contact_email" placeholder="Your Email *" value="">
                        </div>
                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox oepl_required_field" name="contact_number" id="contact_number" placeholder="Your contact number *" value="">
                        </div>
                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox" name="company_name" id="company_name" placeholder="Company Name *" value="">
                        </div>

                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox oepl_required_field" name="job_title" id="job_title" placeholder="Job Title *" value="">
                        </div>
                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox" name="city" id="city" placeholder="City *" value="">
                        </div>

                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox oepl_required_field" name="state" id="state" placeholder="State *" value="">
                        </div>
                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox" name="salery" id="salery" placeholder="Current CTC *" value="">
                        </div>

                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox oepl_required_field" name="ctc" id="ctc" placeholder="Expected CTC *" value="">
                        </div>
                        <div class="col-md-4">
                            <input type="text" class="form-control custom-textbox" name="notice" id="notice" placeholder="Notice Period *" value="">
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 pr-0">
                <div class="solution-title img-xs-right"> <img loading="lazy" src="<?= base_url('public/website_assets/images/our-technologies-bg.svg')?>" class="img-fluid" alt="Personal & Current Work Detail black bacground">
                    <h2 class="second-title">Personal & Work Details</h2>
                </div>
            </div>
        </div>
    </section>

    <img loading="lazy" src="<?= base_url('public/website_assets/images/our-solution-lines-left.svg')?>" class="img-fluid divider-lines" alt="Double divider line">

    <section class="technology-choose mb-5 pb-5 contact-us">
        <div class="row reverse-col-mobile">
            <div class="col-md-9 contact-us-content">
                <div class="contact-form container-fluid">
                    <div class="row">
                        <div class="col-md-4">
                            <select class="form-control custom-textbox custom-select oepl_required_field" name="position" id="position">
                                <option value="Select Position">Select Position</option>
                                <option value="Designer">Designer</option>
                                <option value="Project Training">Project Training</option>
                                <option value="Jr. PHP developer">Jr. PHP developer</option>
                                <option value="Sr. PHP developer">Sr. PHP developer</option>
                            </select>
                        </div>
                        <div class="col-md-4">
                            <select class="form-control custom-textbox custom-select oepl_required_field" name="experience" id="experience">
                                <option value="Select">Select</option>
                                <option value="Trainee">Trainee</option>
                                <option value="Fresher">Fresher</option>
                                <option value="0 to 1 year">0 to 1 year</option>
                                <option value="1 to 2 years">1 to 2 years</option>
                                <option value="2 to 3 years">2 to 3 years</option>
                            </select>
                        </div>
                        <div class="col-md-4">
                            <div class="custom-file form-control custom-textbox">
                                <input type="file" class="custom-file-input" name="custom_file" id="custom_file" value="" placeholder="Upload your resume..." style="position: absolute; left: -9999px;">
                                <input type="text" class="file-upload-input" id="file-upload-input">
                                <label class="upload-label" for="custom_file">Upload</label>
                            </div>
                        </div>
                        <div class="col-md-9">
                            <textarea class="form-control custom-textbox custom-textarea oepl_required_field" name="contact_message" id="contact_message" placeholder="Your message to the hiring manager... *"></textarea>
                        </div>
                    </div>
                    <div class="col-sm-3">
                        <button type="submit" class="contact-btn button6">Submit</button>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="solution-title img-xs-right"> <img loading="lazy" src="<?= base_url('public/website_assets/images/our-technologies-bg.svg')?>" class="img-fluid" alt="Position Applied For background orange">
                    <h2 class="second-title"> Position Applied For </h2>
                </div>
            </div>
        </div>
    </section>
</form>