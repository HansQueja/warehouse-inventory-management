<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\InventoryController;

Route::get('/inventory', [InventoryController::class, 'inventory_list']);

Route::post('/scan', [InventoryController::class, 'scan_item']);