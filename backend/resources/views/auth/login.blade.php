@extends('layouts.auth')
@section('title', 'Sign in')
@section('headline', 'Records, kept in order.')
@section('lead', 'Sign in to manage students, clubs, lockers and subjects.')

@section('content')
    <h2>Sign in</h2>
    <p class="sub">Enter your account details to continue.</p>

    <form method="POST" action="{{ route('login') }}" novalidate>
        @csrf
        <div class="field {{ $errors->has('email') ? 'has-error' : '' }}">
            <label for="email">Email</label>
            <input id="email" type="email" name="email" value="{{ old('email') }}" autocomplete="email" autofocus required>
            @error('email') <p class="error">{{ $message }}</p> @enderror
        </div>

        <div class="field">
            <label for="password">Password</label>
            <input id="password" type="password" name="password" autocomplete="current-password" required>
            @error('password') <p class="error">{{ $message }}</p> @enderror
        </div>

        <label class="check"><input type="checkbox" name="remember"> Keep me signed in</label>

        <button type="submit" class="btn">Sign in</button>
    </form>

    <p class="alt">No account yet? <a href="{{ route('register') }}">Create one</a></p>
@endsection
