<?php

$domen = 'MySQL-5.7';
$my_name = 'root';
$password = '';
$DBName = 'guap30';

$conn = new mysqli($domen, $my_name, $password, $DBName);
if(!$conn) {
    echo('error');    
}
else {
    echo 'успех'. '<br>';
} ?>