@extends('app')

@section('title', 'Special Promo | Precision Tek Motor Services')

@section('description', 'Save on expert auto care with Precision Tek’s latest promos in Subic Bay. Enjoy exclusive discounts on wheel alignment, labor services, and preventive maintenance packages.')

@section('meta')

    @include('pages.promo.meta')

@endsection

@section('content')

@include('pages.promo.content.hero')
@include('pages.promo.content.offer')
@include('pages.promo.content.tire')
@include('pages.promo.content.parts')

@endsection

@push('scripts')
    <script src="{{ mix('/js/pages/promo.js') }}"></script>
@endpush