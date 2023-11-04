<template>
   <li class="catalog__item">
            <a class="catalog__pic" href="#">
              <img :src="image" alt="title">
            </a>

            <h3 class="catalog__title">
              <a href="#">
                {{ title }}
              </a>
            </h3>

            <span class="catalog__price">
              {{ price }}
            </span>

            <ul class="colors colors--black">
              <li class="colors__item">
                <label class="colors__label" for="1">
                  <input class="colors__radio sr-only" type="radio" name="color-1"
                   value="#73B6EA" checked="" id="1">
                  <span class="colors__value" style="background-color: #73B6EA;">
                  </span>
                </label>
              </li>
              <li class="colors__item">
                <label class="colors__label" for="2">
                  <input class="colors__radio sr-only" type="radio" name="color-1"
                   value="#8BE000" id="2">
                  <span class="colors__value" style="background-color: #8BE000;">
                  </span>
                </label>
              </li>
              <li class="colors__item">
                <label class="colors__label" for="3">
                  <input class="colors__radio sr-only" type="radio" name="color-1"
                   value="#222" id="3">
                  <span class="colors__value" style="background-color: #222;">
                  </span>
                </label>
              </li>
            </ul>
          </li>
</template>

<script>
export default {
  props: ['price', 'title', 'image'],
};
</script>
