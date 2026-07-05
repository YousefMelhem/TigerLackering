<template>
  <div class="min-h-screen bg-ink text-blue-50">
    <AppSidebar />
    <div class="min-h-screen lg:pl-[280px]">
      <AppTopBar />
      <main class="px-4 py-5 sm:px-6 lg:px-8">
        <slot />
      </main>
    </div>
  </div>
</template>
