<template>
    <li>
      <picture>
        <img :src="avatar" :alt="altText" />
      </picture>
      <div>
        <p>{{ name }}</p>
        <p>{{ role }}</p>
        <div>
          <a :href="instagramUrl" target="_blank">
            <picture>
              <img src="../../../public/img/insta-icon.svg" alt="Instagram icon" />
            </picture>
            <p>@{{ instagramHandle }}</p>
          </a>
          <a :href="twitterUrl" target="_blank">
            <picture>
              <img src="../../../public/img/x-icon.svg" alt="Twitter icon" />
            </picture>
            <p>@{{ twitterHandle }}</p>
          </a>
        </div>
      </div>
    </li>
  </template>
  
  <script lang="ts" setup>
  defineProps<{
    name: string;
    role: string;
    avatar: string;
    altText: string;
    instagramUrl: string;
    instagramHandle: string;
    twitterUrl: string;
    twitterHandle: string;
  }>();
  </script>