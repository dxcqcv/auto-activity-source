<template>
  <div class="h5-loading-box">
    <svg  id="svg" viewBox="0 0 84 84" version="1.1"  xmlns:xlink="http://www.w3.org/1999/xlink">
        <!-- Generator: Sketch 44.1 (41455) - http://www.bohemiancoding.com/sketch -->
        <title>Oval 4</title>
        <desc>Created with Sketch.</desc>
        <defs></defs>
        <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
            <g id="Artboard" transform="translate(-18.000000, -11.000000)" fill-rule="nonzero" fill="#FFFFFF">
                <path d="M39.7930309,16.1728003 C26.4644027,23.4995186 18,37.5081786 18,53 C18,76.1959595 36.8040405,95 60,95 C83.1959595,95 102,76.1959595 102,53 C102,29.8040405 83.1959595,11 60,11 L60,23 C76.5685425,23 90,36.4314575 90,53 C90,69.5685425 76.5685425,83 60,83 C43.4314575,83 30,69.5685425 30,53 C30,41.9295278 36.0435595,31.9273844 45.5736163,26.6887326 L39.7930309,16.1728003 Z" id="Oval-4"></path>
            </g>
        </g>
    </svg>
</div>
</template>

<script>
export default {
  name: 'Loading'
}
</script>
<style lang="stylus">
.h5-loading-box {
    position: absolute;
    z-index: 9999;
    width: 108px;
    height: 108px;
    margin-left: -54px;
    margin-top: -54px;
    overflow: hidden;
    left: 50%;
    top: 50%;
    border-radius: 100%;
    background:rgba(0,0,0,.5);
}
.h5-loading-box #svg{
    position: absolute;
    left: 50%;
    top: 50%;
    width: 84px;
    height: 84px;
    margin-left: -42px;
    margin-top: -42px;
    -webkit-animation: Loading 1s linear infinite;
    animation: Loading 1s linear infinite;
}
@-webkit-keyframes Loading{
    from{-webkit-transform: rotate(0deg);}
    to{-webkit-transform: rotate(360deg);}
}
@keyframes Loading{
    from{transform: rotate(0deg);}
    to{transform: rotate(360deg);}
}
</style>
