<script lang="ts">
  // Custom component — lives outside upstream paths so it survives gallery upgrades.

  interface Props {
    personId: string;
    canEdit: boolean;
  }

  let { personId, canEdit }: Props = $props();

  let description = $state<string | null>(null);
  let editing = $state(false);
  let draft = $state('');
  let loading = $state(true);
  let saving = $state(false);

  $effect(() => {
    if (!personId) return;
    loading = true;
    fetch(`/api/people/${personId}/description`)
      .then((r) => r.json())
      .then((data: { description: string | null }) => {
        description = data.description;
      })
      .catch(() => {
        description = null;
      })
      .finally(() => {
        loading = false;
      });
  });

  function startEdit() {
    if (!canEdit) return;
    draft = description ?? '';
    editing = true;
  }

  function cancel() {
    editing = false;
  }

  async function save() {
    saving = true;
    try {
      const r = await fetch(`/api/people/${personId}/description`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: draft.trim() || null }),
      });
      if (r.ok) {
        const data: { description: string | null } = await r.json();
        description = data.description;
        editing = false;
      }
    } finally {
      saving = false;
    }
  }

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') cancel();
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) save();
  }
</script>

{#if !loading}
  <div class="mt-1 w-full px-1">
    {#if editing}
      <div class="flex flex-col gap-1">
        <textarea
          class="w-full resize-none rounded border border-gray-300 bg-gray-100 p-1.5 text-sm text-gray-700 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
          rows="3"
          bind:value={draft}
          {onkeydown}
          placeholder="Добавить описание..."
          autofocus
        ></textarea>
        <div class="flex gap-2">
          <button
            class="rounded bg-immich-primary px-2 py-0.5 text-xs text-white hover:bg-immich-primary/80 disabled:opacity-50"
            onclick={save}
            disabled={saving}
          >
            {saving ? '...' : 'Сохранить'}
          </button>
          <button
            class="rounded px-2 py-0.5 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400"
            onclick={cancel}
          >
            Отмена
          </button>
        </div>
      </div>
    {:else}
      <button
        class="w-full text-left text-sm text-gray-500 dark:text-gray-400 {canEdit
          ? 'cursor-pointer hover:text-gray-700 dark:hover:text-gray-200'
          : 'cursor-default'}"
        onclick={startEdit}
        type="button"
      >
        {description || (canEdit ? '+ Добавить описание' : '')}
      </button>
    {/if}
  </div>
{/if}
