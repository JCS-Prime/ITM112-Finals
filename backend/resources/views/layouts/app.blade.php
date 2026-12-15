<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Dashboard') | Student Records</title>
    <link rel="stylesheet" href="{{ asset('css/auth.css') }}">
</head>
<body>
<header class="topbar">
    <div class="in">
        <span class="mark">Student Records</span>
        <div class="who">
            <span>{{ auth()->user()->name }}</span>
            <form method="POST" action="{{ route('logout') }}">
                @csrf
                <button type="submit" class="btn-ghost">Sign out</button>
            </form>
        </div>
    </div>
</header>

<main class="container">
    @if (session('success'))
        <div class="flash">{{ session('success') }}</div>
    @endif
    @yield('content')
</main>

<script>
    // req #4: block double clicks
    document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => {
        const b = f.querySelector('button[type=submit]');
        if (f.dataset.sent) { e.preventDefault(); return; }
        f.dataset.sent = '1';
        if (b) { b.disabled = true; }
    }));
</script>
</body>
</html>
