<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ViewController extends Controller
{
    public function homeView(Request $request)
    {
        return view('pages.home.index');
    }

    public function tireList(Request $request)
    {
        return view('pages.tires.list.index');
    }

    public function tireView(Request $request, $id, $slug)
    {
        $displayName = ucwords(str_replace('-', ' ', $slug));

        return view('pages.tires.view.index', [
            'slug' => $displayName,
            'id' => $id
        ]);
    }

    public function serviceView(Request $request)
    {
        return view('pages.services.index');
    }

    public function partView(Request $request)
    {
        return view('pages.parts.index');
    }

    public function promoView(Request $request)
    {
        return view('pages.promo.index');
    }

    public function aboutUsView(Request $request)
    {
        return view('pages.about-us.index');
    }

    public function contactUsView(Request $request)
    {
        return view('pages.contact-us.index');
    }
}
