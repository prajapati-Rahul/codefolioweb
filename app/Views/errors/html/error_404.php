<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title><?= lang('Errors.pageNotFound') ?> - 404</title>

    <!-- CSS ========================= -->
    <link rel="stylesheet" href="<?= base_url('public/website_assets/css/bootstrap.min.css')?>" lazyload="1">
    <link rel="stylesheet" href="<?= base_url('public/website_assets/css/jquery-ui.min.css')?>" lazyload="1">

    <style>
        body {
            background: #f9f9f9;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            text-align: center;
            margin: 0;
            padding: 0;
        }
        .error-section {
            padding: 80px 20px;
        }
        .error-section h1 {
            font-size: 120px;
            font-weight: 700;
            color: #2d3436;
        }
        .error-section h2 {
            font-size: 28px;
            margin-bottom: 20px;
            color: #636e72;
        }
        .error-section p {
            font-size: 18px;
            color: #636e72;
            margin-bottom: 30px;
        }
        .error-section .btn {
            font-size: 16px;
            padding: 12px 30px;
            border-radius: 30px;
        }
        .error-section img {
            max-width: 350px;
            margin: 20px 0;
        }
    </style>
</head>
<body>

    <section class="error-section">
        <div class="container">
            <h1>404</h1>
            <h2>Oops! Page Not Found</h2>
            <p>
                <?php if (ENVIRONMENT !== 'production') : ?>
                    <?= nl2br(esc($message)) ?>
                <?php else : ?>
                    <?= lang('Errors.sorryCannotFind') ?>
                <?php endif; ?>
            </p>
            
            <img loading="lazy" src="<?= base_url('public/website_assets/images/under-construction.svg')?>" class="img-fluid" alt="Page not found">

            <div>
                <a href="<?= base_url('index.php') ?>" class="btn btn-primary">Go Home</a>
                <a href="<?= base_url('index.php/contact-us') ?>" class="btn btn-outline-secondary">Contact Support</a>
            </div>
        </div>
    </section>

    <!-- Custom Loader -->
    <div class="oe-loader-section">
        <div class="oe-loading-section-title">
            <div class="oe-loader-icon">
                <img src="<?= base_url('public/website_assets/images/sitelogo.png')?>" alt="AssetAmp Loader">
            </div>
        </div>
    </div>

</body>
</html>
