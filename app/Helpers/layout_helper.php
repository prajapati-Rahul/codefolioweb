<?php

function load_user_layout(string $view, array $data = []): string
{
    $header = view('layouts/header', $data);
    $body   = view($view, $data);
    $footer = view('layouts/footer');

    return $header . $body . $footer;
}

function load_admin_layout(string $view, array $data = []): string
{
    $header = view('admin/layouts/header', $data);
    $body   = view($view, $data);
    $footer = view('admin/layouts/footer');

    return $header . $body . $footer;
}

function load_assets_layout(string $view, array $data = []): string
{
    $assets = view('admin/layouts/assets', $data);
    $body   = view($view, $data);

    return $assets . $body;
}