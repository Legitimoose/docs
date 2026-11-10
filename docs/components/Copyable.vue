<script setup lang="ts">

let timeout: undefined | number;

async function copyText(payload: PointerEvent) {
  const el = payload.currentTarget as HTMLSpanElement;
  await navigator.clipboard.writeText(el.textContent);

  el.setAttribute("data-tooltip", "Copied!")

  clearTimeout(timeout);
  timeout = setTimeout(() => { el.setAttribute("data-tooltip", "Copy") }, 1000)
}

</script>

<template>
  <span @click="copyText" data-tooltip="Copy"><slot /></span>
</template>

<style scoped>
  span {
    position: relative;
    text-decoration: underline dotted;
    text-decoration-color: color-mix(in srgb, currentColor 50%, transparent 50%);
    text-underline-offset: 0.3rem;
    display: inline-flex;
    cursor: pointer;

    &:hover::before {
      content: attr(data-tooltip);

      position: absolute;
      top: -1.5rem;
      left: 50%;
      translate: -50% 0;

      pointer-events: none;

      color: var(--vp-code-color);
      font-size: 0.8rem;
      line-height: normal;

      background-color: #101315CC;
      backdrop-filter: blur(3px);
      padding-block: 0.2rem;
      padding-inline: 0.4rem;
      border-radius: 6px;

      animation: fadeUp 0.2s ease;
    }
  }

  @keyframes fadeUp {
    0% {
      top: -0.25rem;
      opacity: 0;
    }
    100% {
      top: -1.5rem;
      opacity: 1;
    }
  }
</style>