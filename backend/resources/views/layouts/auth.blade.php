<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title') | Student Records</title>
    <link rel="stylesheet" href="{{ asset('css/auth.css') }}">
</head>
<body>
<div class="split">
    <aside class="brand">
        <div class="mark">Student Records</div>
        <div>
            <h1>@yield('headline')</h1>
            <p>@yield('lead')</p>
        </div>
        <small>School Management System</small>
    </aside>
    <main class="panel">
        <div class="card">@yield('content')</div>
    </main>
</div>
<script>
    // req #4: block double clicks
    document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => {
        const b = f.querySelector('button[type=submit]');
        if (f.dataset.sent) { e.preventDefault(); return; }
        f.dataset.sent = '1';
        if (b) { b.disabled = true; b.textContent = 'Please wait...'; }
    }));
</script>
</body>
</html>
