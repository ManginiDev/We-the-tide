<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';

  type Variant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'outline' | 'error';
  type Size = 'xs' | 'sm' | 'md';

  let {
    variant = 'primary',
    size = 'sm',
    block = false,
    children,
    class: cls = '',
    ...rest
  }: HTMLButtonAttributes & { variant?: Variant; size?: Size; block?: boolean; children: Snippet } = $props();

  // Full class names so Tailwind can see them.
  const variants: Record<Variant, string> = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    accent: 'btn-accent',
    ghost: 'btn-ghost',
    outline: 'btn-outline',
    error: 'btn-error',
  };
  const sizes: Record<Size, string> = { xs: 'btn-xs', sm: 'btn-sm', md: 'btn-md' };
</script>

<button class="btn {variants[variant]} {sizes[size]} {block ? 'btn-block' : ''} {cls}" {...rest}>
  {@render children()}
</button>
