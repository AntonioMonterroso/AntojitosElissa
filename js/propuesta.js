(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const WA = "50237645139";
  const IVA = 0.12;
  const Q = n => "Q " + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const ic = id => `<svg class="ic"><use href="#i-${id}"/></svg>`;
  document.documentElement.classList.remove("sin-js");

  const PLANES = [
    {
      id: "completo", rec: true, nombre: "Sistema completo",
      para: "Todo el negocio en un solo lugar: mesas, mostrador, caja e inventario.",
      arranque: 1250, mes: 400,
      items: ["Todo lo de Página + pedidos en línea", "Menú QR en cada mesa", "Mostrador en teléfono o tablet", "Cobro en efectivo, transferencia, tarjeta y link", "Inventario con recetas", "Cierre del día y reportes de ventas"]
    },
    {
      id: "pagina", nombre: "Página + pedidos en línea",
      para: "Para recibir pedidos para llevar y a domicilio sin anotar nada.",
      arranque: 1000, mes: 300,
      items: ["Su página con menú, horario y cómo llegar", "Pedidos para llevar y a domicilio", "Aviso de cada pedido por WhatsApp", "Seguimiento del pedido para el cliente", "Pago por transferencia con los datos de su cuenta", "Menú y precios editables desde el teléfono"]
    }
  ];

  const PASOS = [
    { t: "El cliente pide desde su mesa", h: "En el teléfono, toque una tostada, agréguela y toque «Enviar a cocina».", cli: "#/mesa/m3", mos: "#/mostrador", ver: "cli" },
    { t: "Llega al Mostrador al momento", h: "La orden aparece en «Por preparar». Toque «Listo»: el inventario se descuenta solo.", cli: "#/mesa/m3", mos: "#/mostrador", ver: "mos" },
    { t: "Pide la cuenta y se cobra", h: "En el teléfono toque «Pedir la cuenta». En el Mostrador, en «Entregar y cobrar», cobre en efectivo o por transferencia.", cli: "#/mesa/m3", mos: "#/mostrador", ver: "cli" },
    { t: "Pedido para llevar con aviso por WhatsApp", h: "Elija platillos, toque «Continuar» y «Confirmar pedido». El cliente ve el mensaje listo para avisarle por WhatsApp y el pedido entra al Mostrador.", cli: "#/pedir", mos: "#/mostrador", ver: "cli" },
    { t: "Cierre del día y reportes", h: "En Administración vea lo vendido hoy, los platillos más pedidos y el inventario.", cli: "#/", mos: "#/admin", ver: "mos", capCli: "Su página", capMos: "Administración" }
  ];

  const estado = { iva: false, plan: "completo", paso: 0, hechos: new Set() };
  try { const g = JSON.parse(sessionStorage.getItem("elissa.propuesta") || "{}"); Object.assign(estado, { iva: !!g.iva, plan: g.plan || "completo" }); } catch (e) {}
  const guardar = () => { try { sessionStorage.setItem("elissa.propuesta", JSON.stringify({ iva: estado.iva, plan: estado.plan })); } catch (e) {} };
  const conIva = n => estado.iva ? Math.round(n * (1 + IVA) * 100) / 100 : n;

  function pintarPlanes() {
    $("#planes").innerHTML = PLANES.map(p => `
      <article class="plan aparece visto ${p.rec ? "rec" : ""}">
        ${p.rec ? '<span class="plan-etq">Recomendado</span>' : ""}
        <h3>${p.nombre}</h3>
        <p class="plan-para">${p.para}</p>
        <div class="precios">
          <div class="precio"><small>Arranque</small><b>${Q(conIva(p.arranque))}</b><span>pago único</span></div>
          <div class="precio"><small>Mensualidad</small><b>${Q(conIva(p.mes))}</b><span>al mes</span></div>
        </div>
        <ul>${p.items.map((t, i) => `<li class="${p.rec && i === 0 ? "mas" : ""}">${ic("check")}<span>${t}</span></li>`).join("")}</ul>
      </article>`).join("");
    $$(".iva button").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.iva === "1") === estado.iva)));
    pintarElegir();
  }

  function pintarElegir() {
    $("#elegir").innerHTML = PLANES.map(p => `<button role="radio" aria-checked="${p.id === estado.plan}" data-plan="${p.id}" title="Elegir ${p.nombre}"><b>${p.nombre}</b><span>${Q(conIva(p.arranque))} + ${Q(conIva(p.mes))} al mes${estado.iva ? " con IVA" : ""}</span></button>`).join("");
    const p = PLANES.find(x => x.id === estado.plan);
    const txt = `Hola Antonio, vimos la propuesta para Antojitos Elissa y queremos empezar con el plan ${p.nombre} (${Q(conIva(p.arranque))} de arranque + ${Q(conIva(p.mes))} al mes${estado.iva ? ", con IVA" : ""}). ¿Cuándo podemos reunirnos?`;
    $("#wa").href = `https://wa.me/${WA}?text=${encodeURIComponent(txt)}`;
  }

  $(".iva").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    estado.iva = b.dataset.iva === "1"; guardar(); pintarPlanes();
  });
  $("#elegir").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    estado.plan = b.dataset.plan; guardar(); pintarElegir();
  });

  const frCli = $("#fr-cli"), frMos = $("#fr-mos");
  try { sessionStorage.setItem("elissa.pin.caja", "1"); sessionStorage.setItem("elissa.pin.admin", "1"); } catch (e) {}
  const ahora = document.createElement("p");
  ahora.className = "paso-ahora"; ahora.setAttribute("aria-live", "polite");
  $("#pasos").after(ahora);

  function ir(fr, hash) {
    const url = "demo/" + hash;
    if (fr.dataset.url === url) return;
    fr.dataset.url = url;
    if (fr.contentWindow && fr.dataset.cargado) fr.contentWindow.location.hash = hash;
    else fr.src = url;
  }
  [frCli, frMos].forEach(f => f.addEventListener("load", () => { f.dataset.cargado = "1"; }));

  function vista(v) {
    $("#aparatos").dataset.vista = v;
    $("#sel-cli").setAttribute("aria-selected", String(v === "cli"));
    $("#sel-mos").setAttribute("aria-selected", String(v === "mos"));
  }

  function pintarPasos() {
    $("#pasos").innerHTML = PASOS.map((p, i) => `<li class="paso ${i === estado.paso ? "on" : ""} ${estado.hechos.has(i) && i !== estado.paso ? "hecho" : ""}">
      <button data-paso="${i}" aria-current="${i === estado.paso ? "step" : "false"}" title="Mostrar este paso en las pantallas"><span class="paso-n">${i + 1}</span><b>${p.t}</b><span class="paso-hacer">${p.h}</span></button></li>`).join("");
  }

  function paso(i) {
    estado.hechos.add(estado.paso);
    estado.paso = i;
    const p = PASOS[i];
    ir(frCli, p.cli); ir(frMos, p.mos);
    $("#cap-cli").textContent = p.capCli || "Teléfono del cliente";
    $("#cap-mos").textContent = p.capMos || "Mostrador";
    $("#sel-mos-txt").textContent = p.capMos || "Mostrador";
    ahora.innerHTML = `<b>Paso ${i + 1}.</b> ${p.h}`;
    vista(p.ver);
    pintarPasos();
  }

  $("#pasos").addEventListener("click", e => {
    const b = e.target.closest("button[data-paso]"); if (!b) return;
    paso(+b.dataset.paso);
  });
  $(".vista-sel").addEventListener("click", e => {
    const b = e.target.closest("button[data-vista]"); if (!b) return;
    vista(b.dataset.vista);
  });

  function aviso(t) {
    const el = document.createElement("div");
    el.className = "aviso-p"; el.setAttribute("role", "status"); el.textContent = t;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("on"));
    setTimeout(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 300); }, 2400);
  }

  $("#reiniciar").addEventListener("click", () => {
    try { localStorage.removeItem("elissa.demo.v1"); sessionStorage.removeItem("elissa.ui"); } catch (e) {}
    estado.hechos.clear();
    frCli.dataset.url = ""; frMos.dataset.url = ""; frCli.dataset.cargado = ""; frMos.dataset.cargado = "";
    const p = PASOS[0];
    frCli.addEventListener("load", () => ir(frMos, p.mos), { once: true });
    estado.paso = 0;
    ir(frCli, p.cli);
    $("#cap-cli").textContent = "Teléfono del cliente"; $("#cap-mos").textContent = "Mostrador"; $("#sel-mos-txt").textContent = "Mostrador";
    ahora.innerHTML = `<b>Paso 1.</b> ${p.h}`;
    vista(p.ver); pintarPasos();
    aviso("Demo reiniciada con los datos de ejemplo");
  });

  const barra = $("#barra"), menu = $("#menu"), abrir = $("#abrir-menu");
  const cerrarMenu = () => { menu.classList.remove("abierto"); abrir.setAttribute("aria-expanded", "false"); };
  abrir.addEventListener("click", e => {
    e.stopPropagation();
    const ab = !menu.classList.contains("abierto");
    menu.classList.toggle("abierto", ab); abrir.setAttribute("aria-expanded", String(ab));
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) cerrarMenu(); });
  document.addEventListener("click", e => { if (!e.target.closest("#menu")) cerrarMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarMenu(); });
  addEventListener("scroll", () => barra.classList.toggle("con-linea", scrollY > 8), { passive: true });

  const enlaces = $$(".menu a");
  const secs = enlaces.map(a => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const ioSec = new IntersectionObserver(ents => {
      ents.forEach(en => { if (en.isIntersecting) enlaces.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id)); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(s => ioSec.observe(s));
    const io = new IntersectionObserver(ents => {
      ents.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visto"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".aparece").forEach((el, i) => { el.style.transitionDelay = (el.parentElement.children.length > 1 ? Math.min([...el.parentElement.children].indexOf(el), 5) * 50 : 0) + "ms"; io.observe(el); });
  } else $$(".aparece").forEach(el => el.classList.add("visto"));

  pintarPlanes();
  paso(0);
  estado.hechos.clear();
  pintarPasos();
})();
