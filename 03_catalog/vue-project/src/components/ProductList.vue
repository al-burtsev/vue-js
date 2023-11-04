<template>
 <ul class="catalog__list">
      <ProductItem
       v-for="(product, index) in products"
       :key="index"
       :title="product.title"
       :image="product.image"
       :price="product.price"
       ></ProductItem>
        </ul>
</template>

<script>
import ProductItem from './ProductItem.vue';

export default {
  props: ['products'],
  components: {
    ProductItem,
  },
};
</script>
