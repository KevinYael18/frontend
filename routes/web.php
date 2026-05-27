<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductoController;

Route::apiResource('productos', ProductoController::class)
    ->withoutMiddleware([
        \Illuminate\Foundation\Http\Middleware\VerifyCsrfToken::class,
    ]);

Route::get('/', function () {
    return view('welcome');
});