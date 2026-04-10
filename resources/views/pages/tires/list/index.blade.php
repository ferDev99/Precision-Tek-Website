@extends('app')

@section('title', 'Tires | Precision Tek Motor Services')

@section('description', 'Shop premium tires and professional installation at Precision Tek Subic Bay. We offer a wide selection of top tire brands, expert mounting, balancing, and precision alignment services.')

@section('meta')

    @include('pages.tires.list.meta')

@endsection

@section('content')

    @include('layouts.offcanvas-filter')
    @include('pages.tires.list.content.hero')
    @include('pages.tires.list.content.all-tires')

@endsection

@push('scripts')
    <script src="{{ mix('js/library/tire-catalog.js') }}"></script>
    <script src="{{ mix('js/layouts/offcanvas.js') }}"></script>
@endpush