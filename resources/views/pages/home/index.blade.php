@extends('app')

@section('title', 'Precision Tek Motor Services')

@section('description', 'Precision Tek Motor Service is a quality and trusted service.')

@section('meta')

    @include('pages.home.meta')

@endsection

@section('content')

    @include('pages.home.content.hero')
    @include('pages.home.content.catalogue')
    @include('pages.home.content.service')
    @include('pages.home.content.partner')
    @include('pages.home.content.why-choose')
    @include('pages.home.content.about-us')
    @include('pages.home.content.appointment')
    @include('pages.home.content.map')

@endsection

@push('scripts')
    <script src="{{ asset('js/pages/service-img.js') }}"></script>
@endpush

@push('scripts')
    <script src="{{ mix('js/library/tire-catalog.js') }}"></script>
@endpush