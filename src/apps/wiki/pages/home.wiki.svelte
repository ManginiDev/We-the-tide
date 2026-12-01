<script module lang="ts">
  import { t } from '$src/i18n';

  export const meta = { section: 'Game', title: t('wiki.home.title'), order: 0 };
</script>

<article class="flex max-w-3xl flex-col gap-4" data-testid="wiki-home-page">
  <h1 class="text-2xl font-bold">{t('wiki.home.title')}</h1>
  <div role="alert" class="alert alert-warning" data-testid="wiki-spoiler-warning">
    <span>{t('wiki.home.spoilers')}</span>
  </div>
</article>
