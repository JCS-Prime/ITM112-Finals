@extends('layouts.auth')
@section('title', 'Create account')
@section('headline', 'Set up your account.')
@section('lead', 'It takes a minute. Use an email you can access.')

@section('content')
    <h2>Create account</h2>
    <p class="sub">Fill in the details below.</p>

    <form method="POST" action="{{ route('register') }}" novalidate>
        @csrf
        <div class="field {{ $errors->has('name') ? 'has-error' : '' }}">
            <label for="name">Full name</label>
            <input id="name" type="text" name="name" value="{{ old('name') }}" autocomplete="name" autofocus required>
            @error('name') <p class="error">{{ $message }}</p> @enderror
        </div>

        <div class="field {{ $errors->has('email') ? 'has-error' : '' }}">
            <label for="email">Email</label>
            <input id="email" type="email" name="email" value="{{ old('email') }}" autocomplete="email" required>
            @error('email') <p class="error">{{ $message }}</p> @enderror
        </div>

        <div class="field {{ $errors->has('password') ? 'has-error' : '' }}">
            <label for="password">Password</label>
            <input id="password" type="password" name="password" autocomplete="new-password" required>
            @error('password') <p class="error">{{ $message }}</p> @enderror
        </div>

        <div class="field">
            <label for="password_confirmation">Confirm password</label>
            <input id="password_confirmation" type="password" name="password_confirmation" autocomplete="new-password" required>
        </div>

        <button type="submit" class="btn">Create account</button>
    </form>

    <p class="alt">Already registered? <a href="{{ route('login') }}">Sign in</a></p>
@endsection
