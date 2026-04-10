<!DOCTYPE html>
<html lang="en">
<head>
        <title>@yield('title')</title>

        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width height=device-height initial-scale=1.0">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <meta name="description" content="@yield('description')">
        <meta name="author" content="PRECISION TEK MOTOR SERVICES">
        <meta name="robots" content="index, follow">

        @yield('meta')

        <link rel="stylesheet" href="{{ mix('css/app.css') }}">
        <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet">
        <link rel="icon" href="{{ mix('assets/images/ptek-black-red.png') }}" type="image/x-icon">
        
        @stack('styles')
</head>
<body>
    
    @include('layouts.offcanvas')
    @include('layouts.header')

    <main>
        @yield('content')
    </main>

    @include('layouts.footer')

    <script src="{{ mix('js/layouts/header.js') }}"></script>
    
    <script src="{{ mix('js/layouts/navigation.js') }}"></script>
    <script src="{{ mix('js/library/dropdown-btn.js') }}"></script>

    @stack('scripts')

</body>
</html>