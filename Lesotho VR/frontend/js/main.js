window.addEventListener('DOMContentLoaded', () => {
    const scene = document.querySelector('a-scene');
    scene.addEventListener('loaded', () => {
        analytics.init();
        dayNightCycle.init();
        minimap.init();
        handInteractions.init();
        weatherSys.init();
        treasure.init();
        timeTravel.init();
        aiGuide.init();
        ghosts.init();
        voiceCommands.init();
        worldBuilder.init();
        arSelfie.init();
        console.log('Lesotho VR Ultimate – fully loaded');
        analytics.logEvent('app_start', {});
    });
});