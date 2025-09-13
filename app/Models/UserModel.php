<?php

namespace App\Models;

use CodeIgniter\Model;

class UserModel extends Model
{
    protected $table = 'users';
    protected $primaryKey = 'id';
    protected $allowedFields = [
        'prefix', 'first_name', 'last_name', 'email', 'password_hash', 
        'profile_picture', 'created_at', 'created_by', 'modified_at', 'modified_by', 'deleted'
    ];
    protected $useTimestamps = true;
    protected $createdField  = 'created_at';
    protected $updatedField  = 'modified_at';

    // Optional: Add a method to verify password (if using password_hash)
    public function verifyPassword($email, $password)
    {
        $user = $this->where('email', $email)->first();

        // if ($user && password_verify($password, $user['password_hash'])) {
        if ($user && $user['password_hash'] === md5($password)) {
            return $user;
        }
        return false;
    }
}
