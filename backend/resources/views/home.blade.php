@extends('layouts.app')
@section('title', 'Dashboard')

@section('content')
    <h1 class="page-title">Welcome, {{ auth()->user()->name }}</h1>
    <p>Choose a page to view.</p>

    <div class="box">
        <ul style="list-style:none; display:grid; gap:12px;">
            <li><a href="/one-to-one">One-to-one: students and lockers</a></li>
            <li><a href="/one-to-many">One-to-many: teachers and subjects</a></li>
            <li><a href="/many-to-many">Many-to-many: students and clubs</a></li>
            <li><a href="/many-to-many/demo">Many-to-many demo: attach, detach, sync</a></li>
        </ul>
    </div>
@endsection