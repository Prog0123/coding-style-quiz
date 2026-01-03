<script>
  import { cva } from 'class-variance-authority';
  import { cn } from '$lib/utils/cn.js';

  export let variant = 'default';
  export let size = 'default';
  export let disabled = false;

  const buttonVariants = cva(
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
    {
      variants: {
        variant: {
          default: 'bg-blue-600 text-white hover:bg-blue-700',
          secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
        },
        size: {
          default: 'h-10 px-4 py-2',
          lg: 'h-11 px-8 py-3',
        },
      },
      defaultVariants: {
        variant: 'default',
        size: 'default',
      },
    }
  );
</script>

<button
  class={cn(buttonVariants({ variant, size }))}
  {disabled}
  on:click
  type="button"
>
  <slot />
</button>