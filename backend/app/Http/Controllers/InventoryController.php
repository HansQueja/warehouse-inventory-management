<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Inventory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class InventoryController extends Controller
{
    public function scan_item(Request $request)
    {
        $validated = $request->validate([
            'sku' => 'required|string',
            'product_name' => 'required|string',
            'quantity' => 'required|numeric',
            'status' => 'required|string'
        ]);

        Http::asJson()->post('http://ai-service:5000/rfid-scan', [
            'sku' => $validated['sku'],
            'product_name' => $validated['product_name'],
            'quantity' => $validated['quantity'],
            'status' => $validated['status']
        ]);

        return response()->json($validated);
    }

    public function inventory_list()
    {
        $inventory_list = Inventory::select('sku', 'product_name', 'quantity', 'last_scanned', 'status')->get();
        return response()->json($inventory_list);
    }
}
