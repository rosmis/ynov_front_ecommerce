<template>
   <div>
      <div>
         <img src="/img/spk_logo.svg" alt="spk Logo">
         <p>CREDITS</p>
         <img src="/img/spk_logo.svg" alt="spk Logo">
      </div>
      <ul>
         <CreditItem v-for="(credit, index) in credits" 
            :key="index" 
            :name="credit.name" 
            :role="credit.role"
            :avatar="credit.avatar" 
            :altText="credit.altText" 
            :instagramUrl="credit.instagramUrl"
            :instagramHandle="credit.instagramHandle" 
            :twitterUrl="credit.twitterUrl"
            :twitterHandle="credit.twitterHandle" 
         />
      </ul>
      <div class="d">
         <p>Disclaimer</p>
         <p>
            2024 original Scarpackage concept. This website is 100% handcrafted and belongs to all Scarpackage’s conception team. No CMS were harmed during the building process.<br><br>
            Any copy of this concept, reproduction or attempt to steal our flow will be singled out and mocked on social networks shamelessly. Find your own path, creativity and your own inspirations.<br><br>
            If you to want your unique website project, our DM are still open. <br><br>
            n҉҉ö́c̈́l̈́u̶̶̶̶̶̶ë́҉̈́
         </p>
      </div>
   </div>
</template>
 
 <script lang="ts" setup>
 import CreditItem from '../Credits/Item.vue';

 const credits = [
   {
     name: "n҉҉ö́c̈́l̈́u̶̶̶̶̶̶ë́҉̈́",
     role: "concepteur - UX/UI designer",
     avatar: "/img/noclue-avatar.jpg",
     altText: "n҉҉ö́c̈́l̈́u̶̶̶̶̶̶ë́҉̈́'s avatar",
     instagramUrl: "https://www.instagram.com/nocluuue/",
     instagramHandle: "nocluue",
     twitterUrl: "https://x.com/aintnoclue340",
     twitterHandle: "aintnoclue340",
   },
   {
     name: "Simulacres",
     role: "Front end développeur",
     avatar: "/img/simulacres-avatar.jpg",
     altText: "simulacres avatar",
     instagramUrl: "https://www.instagram.com/remi.clauss/",
     instagramHandle: "remi.clauss",
     twitterUrl: "https://x.com/Daistudioo",
     twitterHandle: "simulacres",
   },
   {
     name: "Rosmis",
     role: "Back end développeur",
     avatar: "/img/simulacres-avatar.jpg",
     altText: "rosmis avatar",
     instagramUrl: "https://www.instagram.com/rosmis/",
     instagramHandle: "rosmis",
     twitterUrl: "https://x.com/",
     twitterHandle: "rosmis",
   },
   {
     name: "okdeadend",
     role: "graphic designer",
     avatar: "/img/okdeadend-avatar.jpg",
     altText: "okdeadend avatar",
     instagramUrl: "https://www.instagram.com/okdeadend/",
     instagramHandle: "okdeadend",
     twitterUrl: "https://x.com/okdeadend",
     twitterHandle: "okdeadend",
   },
   {
     name: "nomorecihan",
     role: "motion designer - 3D artist",
     avatar: "/img/nomorecihan-avatar.jpg",
     altText: "nomorecihan avatar",
     instagramUrl: "https://www.instagram.com/nomorecihan/",
     instagramHandle: "nomorecihan",
     twitterUrl: "https://x.com/nomorecihan",
     twitterHandle: "nomorecihan",
   },
 ];
 </script>