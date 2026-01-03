<script>
  import { cn } from '$lib/utils/cn.js';
  
  let className = '';
  export { className as class };
</script>

<div class={cn('rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700', className)}>
  <slot />
</div>