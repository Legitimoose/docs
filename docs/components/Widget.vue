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
    flex: 1;

    justify-content: center;
    align-items: center;
    gap: 10px;

    height: 48px;
    border-radius: 8px;

    background-color: var(--widget-bg);

    transition: 0.2s background-color;

    &.is-button:hover {
      background-color: var(--widget-bg-hover);
      cursor: pointer;
    }
  }

  .widget :slotted(p) {
    line-height: normal;
    margin: 0;

    font-size: 0.9em;
    font-weight: 700;
  }
</style>