<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ViewController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Route::get('/', function () {
//     return view('app');
// });

Route::get('/', [ViewController::class, 'homeView']);
Route::get('/tires', [ViewController::class, 'tireList']);
Route::get('/services', [ViewController::class, 'serviceView']);
Route::get('/parts', [ViewController::class, 'partView']);
Route::get('/promo', [ViewController::class, 'promoView']);
Route::get('/about-us', [ViewController::class, 'aboutUsView']);
Route::get('/contact-us', [ViewController::class, 'contactUsView']);
Route::get('/tires/{id}/{slug}', [ViewController::class, 'tireView']);
