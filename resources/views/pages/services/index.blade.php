@extends('app')

@section('title', 'Services | Precision Tek Motor Services')

@section('description', 'Professional automotive solutions in Subic Bay. Precision Tek provides expert wheel alignment, computer diagnostics, change oil, and underchassis repair to keep your vehicle in top condition.')

@section('meta')

    @include('pages.services.meta')

@endsection

@section('content')

@include('pages.services.content.hero')
@include('pages.services.content.list-service')

@endsection

@push('scripts')
    <script src="{{ mix('js/pages/services.js') }}"></script>
@endpush