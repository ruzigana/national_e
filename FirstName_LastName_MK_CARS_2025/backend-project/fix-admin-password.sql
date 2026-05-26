-- Run this once in phpMyAdmin if login fails with admin / admin123
USE mk_cars;

UPDATE mk_user
SET Password = '$2b$10$f62VIVbGerhMGJhDSRp5ceqRyFwT3SDWABnKRk/hT3P2oGM3rz2aa'
WHERE UserName = 'admin';
