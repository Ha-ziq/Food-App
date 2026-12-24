<template>
  <div class="min-h-screen bg-stone-50 text-stone-800 antialiased">
    <header class="sticky top-0 z-10 border-b border-stone-200 bg-white/80 backdrop-blur">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <RouterLink to="/" class="flex items-center gap-2">
          <span
            class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-lg font-bold text-white"
          >
            F
          </span>
          <span class="text-lg font-semibold tracking-tight text-stone-900">Food App</span>
        </RouterLink>
        <RouterLink
          to="/foods/new"
          class="rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-orange-700"
        >
          + Add food
        </RouterLink>
      </div>
    </header>

    <main class="mx-auto max-w-5xl px-4 py-8">
      <RouterView />
    </main>
  </div>
</template>
