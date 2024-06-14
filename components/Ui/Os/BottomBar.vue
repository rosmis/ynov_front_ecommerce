<template>
    <div class="os-bottom">
        <div class="menu" ref="start">
            <div class="icon">
                <img src="/img/icon-start.png" alt="">
            </div>
        </div>
        <div class="info">
            <div class="location">
                <img src="/img/icon-language.png" alt="">
                <span>Europe/Paris (CEST)</span>
            </div>
            <div class="date">
                <span ref="h">12:00 PM</span>
                <span ref="d">04/04/2024</span>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
const h = ref<HTMLDivElement | null>(null);
const d = ref<HTMLDivElement | null>(null);
const start = ref<HTMLDivElement | null>(null);

function formatDate() {
    var d = new Date(new Date),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('/');
}
function formatAMPM(date: any) {
  var hours = date.getHours();
  var minutes = date.getMinutes();
  var ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0'+minutes : minutes;
  var strTime = hours + ':' + minutes + ' ' + ampm;
  return strTime;
}
function openmenu() {
  console.log('openmenu');
  
}
const { logout } = useSanctumAuth();
onMounted(() => {
  if (h.value) {
    h.value.innerText = formatAMPM(new Date());
  }
  if (d.value) {
    d.value.innerText = formatDate()
  }
  if (start.value) {
    start.value.onclick = logout
  }
});
</script>