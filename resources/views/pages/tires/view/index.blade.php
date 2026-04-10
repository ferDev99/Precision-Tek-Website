@extends('app')

{{-- 1. Dynamic Title --}}
@section('title', "Tires $slug | Precision Tek Motor Services")

@section('description', 'Shop premium tires and professional installation at Precision Tek Subic Bay. We offer a wide selection of top tire brands, expert mounting, balancing, and precision alignment services.')

@section('meta')
    @include('pages.tires.view.meta')
@endsection

@section('content')

    @include('pages.tires.view.content.tire-detail')
    @include('pages.tires.view.content.related')

@endsection

@push('scripts')
    <script src="{{ mix('js/library/tire-catalog.js') }}"></script>    
    <script src="{{ mix('js/library/carousel.js') }}"></script>    
@endpush