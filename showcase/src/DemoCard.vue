<template>
    <article :id="id" class="demo-card">
        <header class="demo-header">
            <h4>{{ title }}</h4>
            <code>{{ name }}</code>
        </header>
        <div class="demo-stage">
            <slot />
        </div>
    </article>
</template>

<script>
export default {
    props: {
        id: { type: String, required: true },
        name: { type: String, required: true },
        title: { type: String, required: true }
    }
};
</script>
