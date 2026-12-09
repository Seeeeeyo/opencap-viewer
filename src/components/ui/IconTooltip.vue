<template>
  <div class="tooltip-container mt-2 mb-2">
    <button
      type="button"
      class="tooltip-icon"
      aria-label="Help information"
      @mouseover="showTooltip = true"
      @mouseleave="showTooltip = false"
      @focus="showTooltip = true"
      @blur="showTooltip = false">
      <i :class="iconClass" aria-hidden="true"></i>
    </button>
    <div v-if="showTooltip" class="tooltip" role="tooltip" v-html="tooltipText"></div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showTooltip: false,
    };
  },
  props: {
    tooltipText: {
      type: String,
      default: "This is a tooltip",
    },
    iconClass: {
      type: String,
      default: "fas fa-question-circle",
    },
  },
};
</script>

<style scoped>
.tooltip-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}
.tooltip {
  position: absolute;
  top: -130px;
  right: 0;
  background-color: #333;
  color: #fff;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 12px;
  white-space: nowrap;
  z-index: 20;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.tooltip-icon {
  cursor: pointer;
  background: transparent;
  border: none;
  color: inherit;
  padding: 4px;
  line-height: 1;
}
</style>