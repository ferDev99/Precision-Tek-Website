@extends('app')

@section('title', 'About Us | Precision Tek Motor Services')

@section('description', 'Precision Tek is Subic Bay’s trusted automotive service center, specializing in precision wheel alignment, computer diagnostics, and preventive maintenance.')

@section('meta')

    @include('pages.about-us.meta')

@endsection

@section('content')

    @include('pages.about-us.content.mission')
    @include('pages.about-us.content.expertise')

@endsection