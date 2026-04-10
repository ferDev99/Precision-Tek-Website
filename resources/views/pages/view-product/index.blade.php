@extends('app')

@section('title', "Tires | Precision Tek Motor Services")

@section('description', 'Shop premium tires and professional installation at Precision Tek Subic Bay. We offer a wide selection of top tire brands, expert mounting, balancing, and precision alignment services.')

@section('meta')

    @include('pages.tires.meta')

@endsection

@section('content')

    @include('pages.tires.content.hero')
    @include('pages.tires.content.all-tires')

@endsection

@push('scripts')
    <script src="{{ mix('js/library/tire-catalog.js') }}"></script>
@endpush