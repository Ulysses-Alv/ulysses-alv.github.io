<template>
  <div class="code-card">
    <div class="code-card-head">
      <div class="code-meta">
        <span class="code-title">{{ title }}</span>
        <span class="code-subsystem">{{ subsystem }}</span>
      </div>
      <div class="code-actions">
        <span class="code-lang">{{ language }}</span>
        <button
          type="button"
          class="copy-btn"
          :aria-label="`Copy ${title} snippet`"
          @click="copyCode"
        >
          {{ copied ? 'Copied' : 'Copy' }}
        </button>
      </div>
    </div>
    <p v-if="note" class="code-note">{{ note }}</p>
    <pre class="code-pre"><code v-html="highlightedHtml"></code></pre>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';

const HLSL_KEYWORDS =
  /\b(float|float2|float3|float4|half|half2|half3|half4|int|uint|bool|void|return|if|else|for|struct|in|out|inout|SV_Target)\b/g;
const CS_KEYWORDS =
  /\b(public|private|static|void|float|int|bool|var|new|if|else|for|foreach|return|out|ref|in|continue|null|true|false|Vector3|Quaternion|AnimationStream|ReadWriteTransformHandle|FloatProperty|DefenseSector|Dictionary|StackDefinition|RenderTexture|GameObject|Camera|CameraClearFlags|Color)\b/g;

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightCode(source: string, language: 'HLSL' | 'C#'): string {
  const escaped = escapeHtml(source);
  const kwPattern = language === 'HLSL' ? HLSL_KEYWORDS : CS_KEYWORDS;
  const tokenRegex =
    /(\/\/[^\n]*|&quot;[^&]*&quot;|"[^"\n]*"|\$?"[^"\n]*"|\b\d+(?:\.\d+)?[fFeE+-]?\d*\b)/g;

  const placeholders: string[] = [];
  const withPlaceholders = escaped.replace(tokenRegex, (match) => {
    const idx = placeholders.length;
    if (match.startsWith('//')) {
      placeholders.push(`<span class="tok-comment">${match}</span>`);
    } else if (match.startsWith('"') || match.startsWith('$"')) {
      placeholders.push(`<span class="tok-string">${match}</span>`);
    } else {
      placeholders.push(`<span class="tok-number">${match}</span>`);
    }
    return `\u0000TOK_${idx}\u0000`;
  });

  const withKeywords = withPlaceholders.replace(
    kwPattern,
    '<span class="tok-kw">$1</span>',
  );

  return withKeywords.replace(/\u0000TOK_(\d+)\u0000/g, (_, idx) => placeholders[Number(idx)] ?? '');
}

export default defineComponent({
  name: 'CodeSnippetCard',
  props: {
    title: {
      type: String,
      required: true,
    },
    subsystem: {
      type: String,
      required: true,
    },
    language: {
      type: String as () => 'HLSL' | 'C#',
      required: true,
    },
    note: {
      type: String,
      default: '',
    },
    code: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const copied = ref(false);
    let timer: ReturnType<typeof setTimeout> | null = null;

    const highlightedHtml = computed(() => highlightCode(props.code, props.language));

    const copyCode = async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(props.code);
        } else {
          const area = document.createElement('textarea');
          area.value = props.code;
          area.setAttribute('readonly', '');
          area.style.position = 'absolute';
          area.style.left = '-9999px';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
        copied.value = true;
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          copied.value = false;
        }, 1800);
      } catch {
        copied.value = false;
      }
    };

    return {
      copied,
      highlightedHtml,
      copyCode,
    };
  },
});
</script>

<style scoped lang="less">
@import '../../css/variables.less';

.code-card {
  border: 1px solid var(--color-border-strong);
  background: #090C11;
}

.code-card-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: #12161F;
  border-bottom: 1px solid var(--color-border);
}

.code-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.code-title {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.code-subsystem {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.code-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.code-lang {
  padding: 0.18rem 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--color-amber);
  background: var(--color-bg);
  border: 1px solid var(--color-border-strong);
}

.copy-btn {
  appearance: none;
  padding: 0.25rem 0.65rem;
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
  transition: background var(--transition-fast), border-color var(--transition-fast);

  &:hover {
    background: var(--color-cobalt);
    border-color: var(--color-cobalt);
  }
}

.code-note {
  margin: 0;
  padding: var(--space-2-5) var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border);
}

.code-pre {
  margin: 0;
  padding: var(--space-4);
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  line-height: 1.6;
  color: #ECEAE2;
  tab-size: 4;
}

:deep(.tok-kw) {
  color: #5B92FF;
  font-weight: 500;
}

:deep(.tok-comment) {
  color: #6B778C;
  font-style: italic;
}

:deep(.tok-string) {
  color: #EAB308;
}

:deep(.tok-number) {
  color: #A6B0C0;
}

@media (prefers-reduced-motion: reduce) {
  .copy-btn {
    transition: none;
  }
}
</style>
