<script>
  import { cn } from '$lib/utils/cn.js';
  
  export let value = 0;
  export let max = 100;
  
  let className = '';
  export { className as class };
  
  $: percentage = (value / max) * 100;
</script>

<div class={cn('w-full rounded-full h-2', className)}>
  <div 
    class="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-300"
    style="width: {percentage}%">
  </div>
</div>