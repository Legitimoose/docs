<template>
  <div class="widget">
    <slot />
  </div>
</template>

<style scoped>
  .widget {
    --widget-bg: var(--vp-c-bg-alt);
    --widget-bg-hover: var(--vp-c-bg);

    display: flex;
    flex-direction: row;
    min-width: min-content;
    flex: 1;

    justify-content: center;
    align-items: center;
    gap: 10px;

    padding: 0.7rem;
    background-color: var(--widget-bg);
    border-radius: 8px;

    transition: 0.2s background-color;

    &.is-button:hover {
      background-color: var(--widget-bg-hover);
      cursor: pointer;
    }
  }

  .widget :slotted(p) {
    margin: 0;

    font-size: 0.9em;
    font-weight: 700;
    white-space: nowrap;
  }
</style>