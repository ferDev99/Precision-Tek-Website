@extends('app')

@section('title', 'Contact Us | Precision Tek Motor Services')

@section('description', 'Get in touch with Precision Tek in Subic Bay for expert auto services. Visit our shop at the Freeport Zone or contact us today to book your wheel alignment, computer scan, or preventive maintenance appointment.')

@section('meta')

    @include('pages.contact-us.meta')

@endsection

@section('content')

    @include('pages.contact-us.content.hero')
    @include('pages.contact-us.content.contact')

@endsection