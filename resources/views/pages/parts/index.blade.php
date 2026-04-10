@extends('app')

@section('title', 'Auto Parts | Precision Tek Motor Services')

@section('description', 'Precision Tek offers high-quality auto parts and supplies in Subic Bay. Get reliable, genuine components for your vehicle’s maintenance and repair needs at our shop.')

@section('meta')

    @include('pages.parts.meta')

@endsection

@section('content')

@include('pages.parts.content.hero')
@include('pages.parts.content.inventory')

@endsection

@push('scripts')
    <script src="{{ mix('/js/pages/part-catalog.js') }}"></script>
@endpush