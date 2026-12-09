<template>
  <div class="speed-control d-flex justify-center" role="group" aria-label="Playback speed">
    <button
      v-for="(s, index) in speeds"
      :key="index"
      type="button"
      class="speed"
      :class="{ selected: s.value === value }"
      :aria-pressed="String(s.value === value)"
      @click="$emit('input', s.value)">
      {{ s.name }}
    </button>
  </div>  
</template>

<script>
export default {
  name: 'SpeedControl',
  props: {
    value: {
      type: Number,
      default: 1
    }
  },
  data () {
    return {
      speeds: [
        { name: '0.1x', value: .1 },
        { name: '0.25x', value: .25 },
        { name: '0.5x', value: .5 },
        { name: '0.75x', value: .75 },
        { name: '1x', value: 1 },
        { name: '2x', value: 2 }
      ]
    }
  },
}
</script>

<style lang="scss" scoped>
.speed-control {
  gap: 2px;

  .speed {
    background: transparent;
    border: none;
    color: inherit;
    font-size: 12px;
    padding: 4px 6px;
    border-radius: 4px;
    cursor: pointer;
    min-width: 28px;
    min-height: 28px;

    &:hover:not(.selected) {
      background-color: rgba(255, 255, 255, 0.12);
    }

    &.selected {
      background-color: white;
      color: black;
      cursor: default;
    }
  }
}
</style>
