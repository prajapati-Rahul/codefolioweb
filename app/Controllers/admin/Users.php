<?php
namespace App\Controllers\Admin;
use App\Controllers\BaseController;

class Users extends BaseController
{
    public function index()
    {
        return load_admin_layout('admin/users/index');
    }

    public function create()
    {
        return load_admin_layout('admin/users/create');
    }

    public function store()
    {
        // Save user logic here
    }

    public function edit($id)
    {
        return load_admin_layout('admin/users/edit', ['id' => $id]);
    }

    public function update($id)
    {
        // Update user logic here
    }

    public function delete($id)
    {
        // Delete user logic here
    }
}
