// Motion language: soft, weighted, no bounce.
// expo.inOut for shape changes, power3 for things entering and travelling, sine for loops.
const ACCENT = '#5DA86A';
const TEXT = '#efe9de';

document.querySelectorAll('.order').forEach(button => {

    const q = s => button.querySelector(s);
    const qa = s => button.querySelectorAll(s);

    const idle = q('.idle'),
          card = q('.card'),
          title = q('.title'),
          headParts = qa('.title, .eta, .meta'),
          scene = q('.scene'),
          route = q('.route'),
          fill = q('.fill'),
          marker = q('.marker'),
          stops = qa('.stop'),
          dots = qa('.stop b'),
          world = q('.world'),
          windowLight = q('.window-light'),
          door = q('.door'),
          doorLight = q('.door-light'),
          knob = q('.knob'),
          pizza = q('.pizza'),
          steam = qa('.steam path'),
          scooter = q('.scooter'),
          bike = q('.bike'),
          head = q('.head'),
          wheels = qa('.wheel'),
          lid = q('.lid'),
          puffs = qa('.puffs circle'),
          done = q('.done'),
          check = q('.check'),
          ring = q('.ring'),
          tick = q('.check path'),
          doneLines = qa('.done-title, .done-meta');

    const FIRST_TITLE = title.textContent;
    const AXLE = '30 84';          // rear axle, local scooter coordinates
    const WHEEL_TURN = 360 / (2 * Math.PI * 12 * 0.9);   // degrees per px travelled

    // ---------- helpers ----------
    const swapTitle = text => gsap.timeline()
        .to(title, { opacity: 0, y: -8, filter: 'blur(4px)', duration: .25, ease: 'power2.in' })
        .call(() => { title.textContent = text; })
        .fromTo(title, { y: 8, filter: 'blur(4px)' },
                       { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, ease: 'power3.out' });

    const reachStop = i => gsap.timeline()
        .fromTo(dots[i], { scale: 1 }, { scale: 1.5, duration: .18, ease: 'power2.out', yoyo: true, repeat: 1 })
        .to(dots[i], { backgroundColor: ACCENT, duration: .3 }, 0)
        .to(stops[i], { color: TEXT, duration: .3 }, 0);

    // body rides on its suspension: small vertical bob while moving
    const ridingBob = duration => gsap.fromTo(bike, { y: 0 },
        { y: -.9, duration: .13, yoyo: true, repeat: Math.round(duration / .13) | 1, ease: 'sine.inOut' });

    // ---------- start state ----------
    gsap.set(scooter, { x: -130, y: 13.6 });
    gsap.set(pizza, { x: 332, y: 90, opacity: 0, scale: .7, transformOrigin: '50% 50%' });
    gsap.set(marker, { x: 0, scale: 0 });
    gsap.set([title, ...doneLines], { filter: 'blur(0px)' });
    button.classList.add('is-idle');

    let state = 'idle';
    const tl = gsap.timeline({ paused: true, onComplete() { state = 'done'; } });

    // ---------- 1. press + morph into the order card ----------
    tl
        .to(button, { scale: .97, duration: .12, ease: 'power2.out' })
        .to(button, { scale: 1, duration: .5, ease: 'power3.out' })
        .to(idle, { opacity: 0, y: -8, filter: 'blur(4px)', duration: .25, ease: 'power2.in' }, '<')
        .to(button, { width: 440, height: 268, borderRadius: 16, backgroundColor: '#1c1a18',
                      boxShadow: '0 0 0 1px rgba(239,233,222,.08)', duration: .8, ease: 'expo.inOut' }, '<.05')
        .set(card, { opacity: 1 }, '-=.35')
        .from(headParts, { opacity: 0, y: 12, filter: 'blur(6px)', duration: .6, stagger: .06, ease: 'power3.out' }, '<')
        .from(scene, { opacity: 0, y: 12, scale: .985, duration: .7, ease: 'power3.out' }, '<.08')
        .from(route, { opacity: 0, y: 12, duration: .6, ease: 'power3.out' }, '<.08')
        .to(windowLight, { opacity: .14, duration: .8, ease: 'sine.inOut' }, '<.1')
        .add(reachStop(0), '<.2')
        .to(marker, { opacity: 1, scale: 1, duration: .45, ease: 'power3.out' }, '<')

    // ---------- 2. rider arrives ----------
        .addLabel('arrive', '-=.2')
        .to(scooter, { x: 150, duration: 1.7, ease: 'power3.out' }, 'arrive')
        .to(wheels, { rotation: `+=${280 * WHEEL_TURN}`, transformOrigin: '50% 50%', duration: 1.7, ease: 'power3.out' }, 'arrive')
        .add(ridingBob(1.2), 'arrive')
        // weight shifts forward as it brakes, then settles back
        .to(bike, { rotation: 2.5, svgOrigin: AXLE, duration: .45, ease: 'sine.inOut' }, 'arrive+=1.1')
        .to(bike, { rotation: 0, svgOrigin: AXLE, duration: .6, ease: 'power3.out' }, '>')
        .to(head, { rotation: 8, svgOrigin: '60 27', duration: .35, ease: 'sine.inOut', yoyo: true, repeat: 1 }, '<.1')

    // ---------- 3. handoff ----------
        .addLabel('pickup', '-=.25')
        .add(swapTitle('Picking up your order'), 'pickup')
        // engine idles while waiting
        .fromTo(bike, { y: 0 }, { y: .4, duration: .07, yoyo: true, repeat: 27, ease: 'sine.inOut' }, 'pickup')
        .to(fill, { scaleX: .5, duration: 2.2, ease: 'power3.inOut' }, 'pickup')
        .to(marker, { x: 196, duration: 2.2, ease: 'power3.inOut' }, 'pickup')
        .to(door, { scaleX: .1, transformOrigin: '0% 50%', duration: .55, ease: 'power3.inOut' }, 'pickup')
        .to(doorLight, { opacity: .18, duration: .55, ease: 'sine.inOut' }, 'pickup')
        .to(knob, { opacity: 0, duration: .15 }, 'pickup')
        .to(lid, { rotation: -105, svgOrigin: '3 20', duration: .6, ease: 'power3.out' }, 'pickup+=.2')
        .to(pizza, { opacity: 1, scale: 1, y: 84, duration: .45, ease: 'power3.out' }, 'pickup+=.35')
        .fromTo(steam, { y: 2, opacity: 0 },
                       { y: -3, opacity: .55, duration: .45, stagger: .15, yoyo: true, repeat: 2, ease: 'sine.inOut' }, 'pickup+=.4')
        .addLabel('toss', 'pickup+=.95')
        .to(pizza, { x: 172, duration: .85, ease: 'power1.inOut' }, 'toss')
        .to(pizza, { y: 12, duration: .42, ease: 'power2.out' }, 'toss')
        .to(pizza, { y: 50, duration: .43, ease: 'power2.in' }, 'toss+=.42')
        .fromTo(pizza, { rotation: 0 }, { rotation: -10, duration: .42, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 'toss')
        .set(pizza, { opacity: 0 })
        // the box lands: carrier dips, lid closes
        .to(bike, { y: 1.6, duration: .12, ease: 'power2.out' }, '<')
        .to(bike, { y: 0, duration: .5, ease: 'power3.out' }, '>')
        .to(lid, { rotation: 0, svgOrigin: '3 20', duration: .45, ease: 'power3.inOut' }, '<-.05')
        .to(door, { scaleX: 1, duration: .55, ease: 'power3.inOut' }, '<.1')
        .to(doorLight, { opacity: 0, duration: .55 }, '<')
        .to(knob, { opacity: 1, duration: .15 }, '>-.1')
        .add(reachStop(1), '<-.2')

    // ---------- 4. off it goes, camera follows ----------
        .addLabel('leave', '+=.1')
        .add(swapTitle('On the way'), 'leave')
        .to(bike, { x: '+=.6', duration: .04, repeat: 7, yoyo: true, ease: 'none' }, 'leave')
        .fromTo(puffs, { x: 0, y: 0, scale: .4, opacity: .5, transformOrigin: '50% 50%' },
                       { x: -18, y: -5, scale: 2.2, opacity: 0, duration: .6, stagger: .15, repeat: 3, ease: 'power2.out' }, 'leave+=.2')
        .addLabel('go', 'leave+=.35')
        // weight shifts back as it pulls away
        .to(bike, { rotation: -3.5, svgOrigin: AXLE, duration: .45, ease: 'power2.out' }, 'go')
        .to(bike, { rotation: 0, svgOrigin: AXLE, duration: .8, ease: 'sine.inOut' }, 'go+=.45')
        .add(ridingBob(2.1), 'go')
        .to(scooter, { x: 190, duration: 1.4, ease: 'power2.inOut' }, 'go')
        .to(world, { x: -400, duration: 2.1, ease: 'power2.in' }, 'go')
        .to(scooter, { x: 440, duration: .8, ease: 'power2.in' }, 'go+=1.35')
        .to(wheels, { rotation: '+=2600', duration: 2.15, ease: 'power2.in' }, 'go')
        .to(fill, { scaleX: 1, duration: 2.1, ease: 'power3.inOut' }, 'go')
        .to(marker, { x: 392, duration: 2.1, ease: 'power3.inOut' }, 'go')
        .add(reachStop(2), 'go+=1.95')

    // ---------- 5. fold back into a button ----------
        .addLabel('close', 'go+=2.4')
        .to([...headParts, scene, route], { opacity: 0, y: -8, filter: 'blur(4px)', duration: .3, stagger: .04, ease: 'power2.in' }, 'close')
        .to(button, { width: 320, height: 64, borderRadius: 12, duration: .8, ease: 'expo.inOut' }, 'close+=.15')
        .set(done, { opacity: 1 }, 'close+=.6')
        .fromTo(check, { scale: .4, opacity: 0 }, { scale: 1, opacity: 1, duration: .6, ease: 'power3.out' }, 'close+=.6')
        .to(tick, { strokeDashoffset: 0, duration: .45, ease: 'power2.out' }, 'close+=.8')
        .fromTo(ring, { scale: 1, opacity: .6 }, { scale: 1.9, opacity: 0, duration: .9, ease: 'power2.out' }, 'close+=.85')
        .from(doneLines, { opacity: 0, x: -10, filter: 'blur(4px)', duration: .55, stagger: .08, ease: 'power3.out' }, 'close+=.7');

    button.addEventListener('click', e => {
        e.preventDefault();

        if (state === 'idle') {
            state = 'running';
            button.classList.remove('is-idle');
            tl.play(0);
        } else if (state === 'done') {
            tl.pause(0);
            title.textContent = FIRST_TITLE;
            gsap.set(title, { opacity: 1, y: 0, filter: 'blur(0px)' });
            button.classList.add('is-idle');
            state = 'idle';
        }
    });
});
