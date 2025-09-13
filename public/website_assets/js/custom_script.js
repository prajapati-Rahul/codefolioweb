(function ($) {
  "use strict";
  $(function () {
    $(document).ready(function () {
      $("#phone_number").keydown(function (e) {
        switch (e.keyCode) {
          case 9:
          case 97:
          case 98:
          case 96:
          case 48:
          case 99:
          case 100:
          case 101:
          case 102:
          case 103:
          case 104:
          case 105:
          case 49:
          case 50:
          case 51:
          case 52:
          case 53:
          case 54:
          case 55:
          case 56:
          case 57:
          case 37:
          case 39:
          case 8:
          case 13:
          case 46:
            return;
        }
        e.preventDefault();
      });

      $(
        "#contact_name, #contact_subject, #phone_number, #contact_message"
      ).blur(function () {
        if ($(this).val() != "") {
          $(this).css("box-shadow", "0 0 10px rgba(0,0,0,.1)");
        }
      });

      $("#contact_email").change(function () {
        var contact_email = $(this).val();
        $(this).css("box-shadow", "0 0 10px rgba(0,0,0,.1)");
        if (contact_email != "") {
          var pattern = /^\b[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,4}\b$/i;

          if (!pattern.test(contact_email)) {
            alert("Please enter valid e-mail address");
            $("#contact_email").css("box-shadow", "red 0px 0px 10px");
            return false;
          }
        }
      });

      var fileInput = $("#custom_file");
      fileInput.on("change", function (event) {
        var fileName = event.target.files[0].name;
        $("#file-upload-input").val(fileName);
      });

      $(".contact-form .oepl_career_btn").click(function () {
        var flag = false;
        var oepl_captcha_key = $("#oepl_captcha_key").val();
        grecaptcha.ready(function () {
          grecaptcha
            .execute(oepl_captcha_key, {
              action: "validate_captcha",
            })
            .then(function (token) {
              document.getElementById("secondaryCaptcha_join").value = token;
            });
        });

        var RequiredField = [
          "contact_name",
          "company_name",
          "contact_email",
          "contact_number",
          "job_title",
          "city",
          "state",
          "salery",
          "ctc",
          "notice",
          "contact_message",
        ];

        var contact_email = $("#contact_email").val();
        if (contact_email != "") {
          var pattern = /^\b[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,4}\b$/i;
          if (!pattern.test(contact_email)) {
            alert("Please enter valid e-mail address");
            return false;
          }
        }

        $.each(RequiredField, function (index, id) {
          if ($("#" + id).val() == "") {
            $("#" + id).css("box-shadow", "0 0 10px red");
            flag = true;
          }
        });

        if (document.getElementById("custom_file").files.length == 0) {
          flag = true;
          $("#custom_file").parent().css("box-shadow", "0 0 10px red");
        }

        if (flag) {
          alert("All * fields are required. Please fill out all field.");
          return false;
        }

        $(".oe-loader-section").show();
        setTimeout(function () {
          var career_form = $("#oepl_career_form");
          var formData = new FormData(career_form[0]);
          formData.append("sub_action", "oepl_career_data_send");

          $.ajax({
            type: "POST",
            url: "contact_email_send.php",
            dataType: "json",
            data: formData,
            cache: false,
            contentType: false,
            processData: false,
            headers: { "api-key": "myKey" },
            success: function (data) {
              $(".oe-loader-section").hide();

              alert(data.message);
              $(".oepl_required_field").val("");
              grecaptcha.reset();
            },
          });
        }, 3000);
      });

      $(".contact-form .oepl_contact_btn").click(function () {
        var flag = false;

        var oepl_captcha_key = $("#oepl_captcha_key").val();

        grecaptcha.ready(function () {
          grecaptcha
            .execute(oepl_captcha_key, {
              action: "validate_captcha",
            })
            .then(function (token) {
              document.getElementById("secondaryCaptcha_join").value = token;
            });
        });

        var RequiredField = [
          "contact_name",
          "contact_message",
          "contact_email",
          "contact_subject",
        ];

        var contact_email = $("#contact_email").val();
        if (contact_email != "") {
          var pattern = /^\b[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,4}\b$/i;
          if (!pattern.test(contact_email)) {
            alert("Please enter valid e-mail address");
            return false;
          }
        }

        $.each(RequiredField, function (index, id) {
          if ($("#" + id).val() == "") {
            $("#" + id).css("box-shadow", "0 0 10px red");
            flag = true;
          }
        });

        if (flag) {
          alert("All fields are required. Please fill out all field.");
          return false;
        }

        $(".oe-loader-section").show();

        // get current URL
        $("#oepl-contact-form").append(
          '<input type="hidden" name="request_url" value="' +
            window.location.href +
            '" />'
        );

        setTimeout(function () {
          $.ajax({
            type: "POST",
            url: "contact_email_send.php",
            dataType: "json",
            data: $("#oepl-contact-form").serialize(),
            headers: { "api-key": "myKey" },
            success: function (data) {
              $(".oe-loader-section").hide();
              alert(data.message);
              $(".oepl_required_field").val("");
              grecaptcha.reset();

              $([document.documentElement, document.body]).animate({
                scrollTop: $("#contactus-page").offset().top - 200,
              });
            },
          });
        }, 3000);
      });
    });
  });
})(jQuery);
