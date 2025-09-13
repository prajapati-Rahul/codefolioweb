<?php
$session = session();
if (!isset($data)) {
  $data = $session->getFlashdata('data');
}
?>
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
<meta name="description" content="Responsive Admin &amp; Dashboard Template based on Bootstrap 5">
<meta name="keywords" content="">
<link rel="shortcut icon" href="<?= base_url('public/admin_assets/img/icons/icon-48x48.png');?>" />

<title> <?= isset($data['title']) ? esc($data['title']) : 'Codefolio';?> </title>
<link href="<?= base_url('public/admin_assets/css/app.css');?>" rel="stylesheet">
<script src="<?= base_url('public/admin_assets/js/app.js');?>"></script>