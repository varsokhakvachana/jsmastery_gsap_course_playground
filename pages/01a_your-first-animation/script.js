gsap.to('.card', {
    opacity: 1,
    scale: 1,
    duration: 1,
    onComplete: () => {
        gsap.to('.card', {
            y: -20,
            repeat: -1,
            yoyo: true,
            duration: 0.5,
        });
        gsap.to('.card', {
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6)",
            repeat: -1,
            yoyo: true,
            duration: 1,
        })
    }
});