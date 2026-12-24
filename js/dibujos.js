/* Dibujos que se muestran cuando un producto no tiene foto. */
const DIBUJOS = {
  heladera: { fondo: "#ffc93c", svg: `
    <rect x="28" y="4" width="64" height="110" rx="8" fill="#a92815"/><rect x="33" y="9" width="54" height="100" rx="4" fill="#e9f6ff"/>
    <path d="M33 42h54M33 74h54" stroke="#a9cfe6" stroke-width="3"/><circle cx="48" cy="34" r="6" fill="#f59a23"/><circle cx="64" cy="34" r="6" fill="#2e8b57"/><rect x="42" y="54" width="12" height="19" rx="2" fill="#2f55d9"/><rect x="60" y="84" width="20" height="18" rx="3" fill="#ffc93c"/>
    <g class="d-puerta"><rect x="28" y="4" width="64" height="110" rx="8" fill="#f2452e"/><path d="M28 42h64" stroke="#a92815" stroke-width="3"/><path d="M83 22v13M83 50v28" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
    <path d="M36 114v4M84 114v4" stroke="#14235c" stroke-width="7"/>` },
  lavarropas: { fondo: "#bcdcf5", svg: `
    <rect x="14" y="8" width="92" height="106" rx="7" fill="#fff"/><path d="M14 30h92" stroke="#bcdcf5" stroke-width="3"/><circle cx="28" cy="19" r="5" fill="#f2452e"/><rect x="40" y="15" width="26" height="8" rx="2" fill="#14235c"/>
    <circle cx="60" cy="71" r="33" fill="#2f55d9"/><circle cx="60" cy="71" r="25" fill="#d8effb"/>
    <g class="d-gira"><circle cx="60" cy="71" r="23" fill="transparent"/><path d="M40 76q10-12 20-3t21-4q-2 19-21 20-17-1-20-13z" fill="#f2452e"/><path d="M46 62q8-12 18-8l-4 13z" fill="#ffc93c"/></g>` },
  cocina: { fondo: "#ffb3a3", svg: `
    <path d="M22 14h20M50 14h20M78 14h20" stroke="#14235c" stroke-width="5" stroke-linecap="round"/><rect x="14" y="18" width="92" height="96" rx="6" fill="#2f55d9"/>
    <g fill="#fff"><circle cx="28" cy="31" r="5"/><circle cx="44" cy="31" r="5"/><circle cx="76" cy="31" r="5"/><circle cx="92" cy="31" r="5"/><rect x="26" y="43" width="68" height="5" rx="2.500"/></g>
    <rect class="d-luz" x="26" y="55" width="68" height="46" rx="5" fill="#14235c"/><path d="M30 90h60" stroke="#8fa3e8" stroke-width="2"/><path d="M44 89h32l-3-9H47zM47 79q3-10 13-10t13 10z" fill="#8c4a1f"/>` },
  microondas: { fondo: "#ffc93c", svg: `
    <rect x="4" y="28" width="112" height="68" rx="7" fill="#14235c"/><rect class="d-luz" x="13" y="38" width="70" height="48" rx="4" fill="#5570c9"/>
    <path d="M28 82h40" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M34 78q14-24 28 0z" fill="#f2452e"/>
    <rect x="90" y="38" width="19" height="11" rx="2" fill="#bfe3f7"/><g fill="#fff"><circle cx="94" cy="59" r="3"/><circle cx="105" cy="59" r="3"/><circle cx="94" cy="69" r="3"/><circle cx="105" cy="69" r="3"/></g><rect x="91" y="78" width="17" height="7" rx="2" fill="#f2452e"/>` },
  licuadora: { fondo: "#bcdcf5", svg: `
    <path d="M32 114l7-32h42l7 32z" fill="#f2452e"/><circle cx="60" cy="99" r="7" fill="#fff"/>
    <path d="M30 16h60l-9 66H39z" fill="#f4fbff"/><path d="M88 28q18 2 12 26l-15 4" fill="none" stroke="#14235c" stroke-width="6"/><path d="M33 40h54l-6 42H39z" fill="#f59a23"/>
    <g class="d-gira"><circle cx="60" cy="62" r="14" fill="transparent"/><circle cx="51" cy="55" r="4" fill="#ffe08a"/><circle cx="69" cy="69" r="4" fill="#ffe08a"/></g><rect x="26" y="8" width="68" height="9" rx="4" fill="#14235c"/>` },
  pava: { fondo: "#ffb3a3", svg: `
    <g class="d-vapor" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M20 30q-6-7 0-14t0-14"/></g>
    <rect x="28" y="106" width="68" height="8" rx="3" fill="#14235c"/><path d="M32 106l8-70h44l8 70z" fill="#fff"/><path d="M40 48L18 38l23-6z" fill="#fff"/><path d="M40 36q22-18 44 0z" fill="#2f55d9"/><circle cx="62" cy="23" r="5" fill="#14235c"/>
    <path d="M86 46q26 2 18 44H92" fill="none" stroke="#14235c" stroke-width="8" stroke-linecap="round"/><rect x="57" y="54" width="10" height="38" rx="5" fill="#2f55d9"/>` },
  aspiradora: { fondo: "#ffc93c", svg: `
    <g class="d-mueve"><path d="M74 70Q70 8 38 22L18 104" fill="none" stroke="#14235c" stroke-width="6" stroke-linecap="round"/><path d="M2 112l5-10h30l5 10z" fill="#f2452e"/></g>
    <path d="M54 104V86q4-26 32-26 30 2 30 44z" fill="#2f55d9"/><circle cx="82" cy="80" r="11" fill="#bfe3f7"/><circle cx="100" cy="101" r="13" fill="#14235c"/><circle cx="100" cy="101" r="5" fill="#fff"/><circle cx="62" cy="107" r="7" fill="#14235c"/>` },
  ventilador: { fondo: "#bcdcf5", svg: `
    <path d="M60 50v60" stroke="#14235c" stroke-width="7"/><path d="M34 114q26-12 52 0z" fill="#14235c"/><circle cx="60" cy="44" r="42" fill="#f4fbff" stroke="#2f55d9" stroke-width="5"/>
    <g class="d-gira" fill="#f2452e"><circle cx="60" cy="44" r="36" fill="transparent"/><path id="aspa" d="M60 44q-22-14-12-32 18-4 12 32z"/><path d="M60 44q-22-14-12-32 18-4 12 32z" transform="rotate(120 60 44)"/><path d="M60 44q-22-14-12-32 18-4 12 32z" transform="rotate(240 60 44)"/></g><circle cx="60" cy="44" r="7" fill="#14235c"/>` },
};
