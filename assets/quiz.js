/* Mini-quiz de révision — BE-ESGIS
   QCM corrigés instantanément et cartes mémo, à partir de assets/quiz-questions.js.
   API (utilisée par assets/app.js) :
     Quiz.monter(element, options)  -> affiche le quiz dans « element »
     Quiz.meilleur(cle)             -> meilleur score enregistré { score, total, pct, date } ou null
   options : { cle, titre, sousTitre, couleur, questions, matieres?, lienMatiere?, signaler?, proposer? }
   Aucune donnée n'est envoyée : les meilleurs scores restent dans le navigateur (localStorage). */
(function () {
    'use strict';

    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    /* Texte entre accents graves `…` affiché en police code */
    const texte = (s) => esc(s).replace(/`([^`]+)`/g, '<code class="quiz-code">$1</code>');
    const melanger = (t) => {
        const a = t.slice();
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        return a;
    };
    const pluriel = (n, s, p) => n + ' ' + (n > 1 ? (p || s + 's') : s);
    const icones = () => { if (window.lucide) window.lucide.createIcons(); };
    const LETTRES = ['A', 'B', 'C', 'D', 'E', 'F'];
    const PAR_PARTIE = 10;

    const stock = {
        lire(k) { try { return JSON.parse(localStorage.getItem('be-esgis:quiz:' + k) || 'null'); } catch (e) { return null; } },
        ecrire(k, v) { try { localStorage.setItem('be-esgis:quiz:' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
    };
    function meilleur(cle) {
        const v = stock.lire(cle);
        return v && typeof v.pct === 'number' ? v : null;
    }

    const valide = (q) => q && typeof q.q === 'string' && Array.isArray(q.r) && q.r.length >= 2 && q.r.length <= LETTRES.length
        && Number.isInteger(q.ok) && q.ok >= 0 && q.ok < q.r.length;

    const BTN = {
        principal: 'inline-flex items-center justify-center gap-2 bg-brand-dark hover:bg-slate-800 text-white text-sm font-semibold py-2.5 px-4 rounded-xl shadow-sm smooth-transition focus-ring',
        secondaire: 'inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold py-2.5 px-4 rounded-xl smooth-transition focus-ring',
        discret: 'inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-brand-dark hover:bg-slate-100 text-xs font-medium px-2.5 py-2 rounded-lg smooth-transition focus-ring',
    };
    const CARTE = 'bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden';
    const PIED = 'px-4 sm:px-6 py-3 border-t border-slate-100 bg-slate-50/70';

    /* ------------------------------------------------------------------ */
    /* Clavier : une seule partie active à la fois                         */
    /* ------------------------------------------------------------------ */
    let actif = null;
    document.addEventListener('keydown', (e) => {
        if (!actif || !actif.racine.isConnected) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
        if (document.querySelector('dialog[open]')) return;
        touche(actif, e);
    });

    function touche(P, e) {
        const k = e.key;
        const surBouton = !!(e.target && e.target.closest && e.target.closest('button, a'));
        if (P.ecran === 'qcm') {
            if (!P.rep[P.i]) {
                if (k.length !== 1) return;
                const lettre = 'abcdef'.indexOf(k.toLowerCase());
                const i = lettre >= 0 ? lettre : '123456'.indexOf(k);
                if (i >= 0 && i < P.serie[P.i].ordre.length) { e.preventDefault(); choisir(P, i); }
            } else if ((k === 'Enter' && !surBouton) || k === 'ArrowRight') {
                e.preventDefault(); suivant(P);
            }
        } else if (P.ecran === 'cartes') {
            if (!P.retournee) {
                if ((k === ' ' || k === 'Enter') && !surBouton) { e.preventDefault(); retourner(P); }
            } else if (k === 'ArrowLeft') { e.preventDefault(); noter(P, false); }
            else if (k === 'ArrowRight') { e.preventDefault(); noter(P, true); }
        }
    }

    /* ------------------------------------------------------------------ */
    /* Montage et déroulement                                              */
    /* ------------------------------------------------------------------ */
    function monter(racine, opts) {
        opts = opts || {};
        const P = {
            racine, opts,
            toutes: (opts.questions || []).filter(valide),
            ecran: 'intro',          // intro | qcm | cartes | fin
            mode: 'qcm',             // qcm | cartes
            sel: new Set(),          // matières choisies (vide = toutes)
            nb: PAR_PARTIE,          // questions par partie (0 = toutes)
            serie: [], i: 0, rep: [], retournee: false, revision: false, record: '',
        };
        racine.classList.add('quiz-racine');
        racine.onclick = (e) => clic(P, e);
        actif = P;
        rendre(P);
        return P;
    }

    const reserve = (P) => P.toutes.filter((q) => !P.sel.size || P.sel.has(q._m));
    /* Longueurs proposées pour n questions disponibles (0 = toutes), et longueur retenue :
       le choix de l'étudiant est conservé quand il reste possible */
    const taillesPossibles = (n) => [PAR_PARTIE, 2 * PAR_PARTIE, 0].filter((t) => t === 0 || t < n);
    function longueur(P, n) {
        const t = taillesPossibles(n);
        return t.includes(P.nb) ? P.nb : t[0];
    }

    function demarrer(P, mode, liste) {
        let serie = melanger(liste || reserve(P));
        if (!liste) { const nb = longueur(P, serie.length); if (nb) serie = serie.slice(0, nb); }
        if (!serie.length) return;
        P.mode = mode;
        P.revision = !!liste;
        P.serie = serie.map((q) => ({ q, ordre: melanger(q.r.map((_, k) => k)) }));
        P.i = 0; P.rep = []; P.retournee = false; P.record = '';
        P.ecran = mode;
        rendre(P, true);
    }

    function choisir(P, k) {
        if (P.ecran !== 'qcm' || P.rep[P.i]) return;
        const it = P.serie[P.i];
        if (k < 0 || k >= it.ordre.length) return;
        const choisi = it.ordre[k];
        P.rep[P.i] = { q: it.q, choisi, juste: choisi === it.q.ok };
        rendre(P);
        viser(P, '[data-q-action="suivant"]');
    }

    function retourner(P) {
        if (P.ecran !== 'cartes' || P.retournee) return;
        P.retournee = true;
        rendre(P);
        viser(P, '[data-q-action="su"]');
    }

    function noter(P, su) {
        if (P.ecran !== 'cartes' || !P.retournee) return;
        P.rep[P.i] = { q: P.serie[P.i].q, su };
        P.retournee = false;
        suivant(P);
    }

    function suivant(P) {
        if (P.i < P.serie.length - 1) { P.i++; rendre(P, true); return; }
        terminer(P);
    }

    function terminer(P) {
        P.ecran = 'fin';
        if (P.mode === 'qcm' && !P.revision) {
            const total = P.serie.length;
            const score = P.rep.filter((r) => r && r.juste).length;
            const pct = Math.round((100 * score) / total);
            const avant = meilleur(P.opts.cle);
            if (!avant || pct > avant.pct || (pct === avant.pct && total > avant.total)) {
                stock.ecrire(P.opts.cle, { score, total, pct, date: new Date().toISOString().slice(0, 10) });
                P.record = avant ? 'record' : 'premier';
            }
        }
        rendre(P, true);
    }

    const aRevoir = (P) => P.rep.filter((r) => r && (P.mode === 'qcm' ? !r.juste : !r.su)).map((r) => r.q);

    function clic(P, e) {
        const b = e.target.closest('[data-q-mode], [data-q-mat], [data-q-nb], [data-q-choix], [data-q-action]');
        if (!b || !P.racine.contains(b) || b.disabled) return;
        if (b.hasAttribute('data-q-mode')) { demarrer(P, b.getAttribute('data-q-mode')); return; }
        if (b.hasAttribute('data-q-mat')) {
            const id = b.getAttribute('data-q-mat');
            if (!id) P.sel.clear();
            else if (P.sel.has(id)) P.sel.delete(id);
            else P.sel.add(id);
            if (P.opts.matieres && P.sel.size === P.opts.matieres.length) P.sel.clear();
            rendre(P);
            return;
        }
        if (b.hasAttribute('data-q-nb')) { P.nb = +b.getAttribute('data-q-nb'); rendre(P); return; }
        if (b.hasAttribute('data-q-choix')) { choisir(P, +b.getAttribute('data-q-choix')); return; }
        const a = b.getAttribute('data-q-action');
        if (a === 'suivant') suivant(P);
        else if (a === 'retourner') retourner(P);
        else if (a === 'su') noter(P, true);
        else if (a === 'arevoir') noter(P, false);
        else if (a === 'erreurs') demarrer(P, P.mode, aRevoir(P));
        else if (a === 'rejouer') demarrer(P, P.mode);
        else if (a === 'intro' || a === 'quitter') { P.ecran = 'intro'; rendre(P, true); }
    }

    /* ------------------------------------------------------------------ */
    /* Affichage                                                           */
    /* ------------------------------------------------------------------ */
    function rendre(P, nouvelEcran) {
        actif = P;
        const vue = P.ecran === 'intro' ? vIntro : P.ecran === 'qcm' ? vQcm : P.ecran === 'cartes' ? vCartes : (P.mode === 'qcm' ? vFinQcm : vFinCartes);
        P.racine.innerHTML = vue(P);
        icones();
        if (nouvelEcran) {
            const haut = P.racine.getBoundingClientRect().top;
            if (haut < 0 || haut > window.innerHeight * 0.7) P.racine.scrollIntoView({ block: 'start' });
            const t = P.racine.querySelector('[data-q-titre]');
            if (t && P.ecran !== 'intro') t.focus({ preventScroll: true });
        }
    }

    /* Met le focus sur le bouton d'action et garde le pied visible (sans défilement animé) */
    function viser(P, sel) {
        const b = P.racine.querySelector(sel);
        if (!b) return;
        b.focus({ preventScroll: true });
        const pied = P.racine.querySelector('[data-q-pied]');
        if (pied && pied.getBoundingClientRect().bottom > window.innerHeight) pied.scrollIntoView({ block: 'nearest' });
    }

    function nomMatiere(P, id) {
        const m = (P.opts.matieres || []).find((x) => x.id === id);
        return m ? m.nom : '';
    }
    function etiquette(P, q) {
        const nom = P.opts.matieres && P.opts.matieres.length > 1 ? nomMatiere(P, q._m) : '';
        return nom ? `<p class="inline-flex items-center text-[11px] font-semibold text-slate-500 bg-slate-100 rounded-md px-2 py-0.5 mb-3">${esc(nom)}</p>` : '';
    }
    const vCode = (q) => (q.code ? `<pre class="quiz-pre">${esc(q.code)}</pre>` : '');
    function vBarre(P, faits) {
        const n = P.serie.length;
        return `<div class="quiz-barre" role="progressbar" aria-label="Progression" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${faits}"><span style="width:${Math.round((100 * faits) / n)}%"></span></div>`;
    }

    /* ----- Écran d'accueil du quiz ----- */
    function vIntro(P) {
        const o = P.opts;
        const c = o.couleur || 'slate';
        const n = reserve(P).length;
        const tailles = taillesPossibles(n);
        const nb = longueur(P, n);
        const parPartie = nb || n;
        const best = meilleur(o.cle);

        const choixMatieres = o.matieres && o.matieres.length > 1 ? `
            <div class="mt-6">
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Matières</p>
                <div class="flex flex-wrap gap-2">
                    <button type="button" class="chip" data-q-mat="" aria-pressed="${!P.sel.size}">Toutes</button>
                    ${o.matieres.map((m) => `<button type="button" class="chip" data-q-mat="${esc(m.id)}" aria-pressed="${P.sel.has(m.id)}">${esc(m.nom)} <span class="chip-nb">${m.n}</span></button>`).join('')}
                </div>
            </div>` : '';
        const blocLongueur = tailles.length > 1 ? `
            <div class="mt-5">
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Longueur</p>
                <div class="inline-flex bg-slate-100 rounded-xl p-1 text-xs font-semibold" role="group" aria-label="Nombre de questions">
                    ${tailles.map((t) => `<button type="button" data-q-nb="${t}" aria-pressed="${nb === t}" class="px-3 py-1.5 rounded-lg smooth-transition ${nb === t ?'bg-white text-brand-dark shadow-sm' : 'text-slate-500 hover:text-brand-dark'}">${t ? t + ' questions' : 'Toutes (' + n + ')'}</button>`).join('')}
                </div>
            </div>` : '';

        return `
        <div class="${CARTE}">
            <div class="p-5 sm:p-6">
                <div class="flex items-start gap-4">
                    <span class="w-11 h-11 shrink-0 rounded-xl bg-${c}-50 text-${c}-600 flex items-center justify-center"><i data-lucide="list-checks" class="w-5 h-5"></i></span>
                    <div class="min-w-0">
                        <h2 class="font-display text-lg sm:text-xl font-bold text-brand-dark leading-snug">${esc(o.titre || 'Quiz')}</h2>
                        ${o.sousTitre ? `<p class="text-sm text-slate-500 mt-1 leading-relaxed">${esc(o.sousTitre)}</p>` : ''}
                        ${best ? `<p class="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1"><i data-lucide="trophy" class="w-3.5 h-3.5 text-amber-500"></i>Meilleur score : ${best.pct} % (${best.score}/${best.total})</p>` : ''}
                    </div>
                </div>
                ${choixMatieres}${blocLongueur}
                <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button type="button" data-q-mode="qcm" class="quiz-mode focus-ring" ${n ? '' : 'disabled'}>
                        <span class="quiz-mode-icone bg-brand-dark text-white"><i data-lucide="list-checks" class="w-4 h-4"></i></span>
                        <span class="min-w-0">
                            <span class="block text-sm font-bold text-brand-dark">Lancer le quiz</span>
                            <span class="block text-xs text-slate-500 mt-0.5 leading-relaxed">${pluriel(parPartie, 'question')} · correction immédiate et score final</span>
                        </span>
                    </button>
                    <button type="button" data-q-mode="cartes" class="quiz-mode focus-ring" ${n ? '' : 'disabled'}>
                        <span class="quiz-mode-icone bg-slate-100 text-slate-600"><i data-lucide="layers" class="w-4 h-4"></i></span>
                        <span class="min-w-0">
                            <span class="block text-sm font-bold text-brand-dark">Cartes mémo</span>
                            <span class="block text-xs text-slate-500 mt-0.5 leading-relaxed">Cherchez la réponse de tête, puis retournez la carte</span>
                        </span>
                    </button>
                </div>
            </div>
            <div class="${PIED} flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
                <span class="flex items-start gap-1.5"><i data-lucide="info" class="w-3.5 h-3.5 shrink-0 mt-px"></i><span>Questions rédigées avec l'aide d'une IA à partir du programme : en cas de doute, le cours fait foi.</span></span>
                ${o.proposer ? `<a href="${esc(o.proposer)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-brand-dark shrink-0"><i data-lucide="plus" class="w-3.5 h-3.5"></i>Proposer une question</a>` : ''}
            </div>
        </div>`;
    }

    /* ----- Question de QCM ----- */
    function vQcm(P) {
        const it = P.serie[P.i];
        const q = it.q;
        const r = P.rep[P.i];
        const n = P.serie.length;
        const score = P.rep.filter((x) => x && x.juste).length;
        const dernier = P.i === n - 1;

        const choix = it.ordre.map((src, k) => {
            let etat = '';
            let marque = '';
            if (r) {
                if (src === q.ok) { etat = 'est-bonne'; marque = '<i data-lucide="check" class="w-4 h-4 ml-auto shrink-0 mt-0.5"></i>'; }
                else if (src === r.choisi) { etat = 'est-fausse'; marque = '<i data-lucide="x" class="w-4 h-4 ml-auto shrink-0 mt-0.5"></i>'; }
                else etat = 'est-neutre';
            }
            return `<button type="button" class="quiz-choix ${etat}" data-q-choix="${k}" ${r ? 'disabled' : ''} aria-keyshortcuts="${LETTRES[k]}">
                <span class="quiz-lettre">${LETTRES[k]}</span><span class="min-w-0">${texte(q.r[src])}</span>${marque}</button>`;
        }).join('');

        return `
        <div class="${CARTE}">
            <div class="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 border-b border-slate-100">
                <p class="text-xs font-semibold text-slate-500">${P.revision ? 'Révision · ' : ''}Question <span class="text-brand-dark">${P.i + 1}</span> sur ${n}</p>
                <div class="flex items-center gap-2">
                    <span class="text-xs text-slate-500">Score : <span class="font-semibold text-brand-dark">${score}</span></span>
                    <button type="button" data-q-action="quitter" class="${BTN.discret}" aria-label="Quitter le quiz"><i data-lucide="x" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Quitter</span></button>
                </div>
            </div>
            ${vBarre(P, P.i + (r ? 1 : 0))}
            <div class="p-4 sm:p-6">
                ${etiquette(P, q)}
                <h3 class="font-display text-[17px] sm:text-lg font-bold text-brand-dark leading-snug outline-none" tabindex="-1" data-q-titre>${texte(q.q)}</h3>
                ${vCode(q)}
                <div class="mt-5 grid gap-2.5" role="group" aria-label="Réponses proposées">${choix}</div>
                <div aria-live="polite">${r ? vRetour(P, q, r) : ''}</div>
            </div>
            <div class="${PIED} flex items-center justify-between gap-3 min-h-[3.75rem]" data-q-pied>
                <p class="text-[11px] text-slate-400 hidden sm:block">${r ? 'Entrée : question suivante' : 'Touches A à ' + LETTRES[it.ordre.length - 1] + ' pour répondre'}</p>
                ${r ? `<button type="button" data-q-action="suivant" class="${BTN.principal} w-full sm:w-auto sm:ml-auto">${dernier ? 'Voir mon score' : 'Question suivante'}<i data-lucide="${dernier ? 'flag' : 'arrow-right'}" class="w-4 h-4"></i></button>` : '<p class="text-xs text-slate-400 sm:hidden">Choisissez une réponse.</p>'}
            </div>
        </div>`;
    }

    function vRetour(P, q, r) {
        const ok = r.juste;
        const lien = P.opts.signaler ? P.opts.signaler(q) : '';
        return `<div class="mt-5 rounded-xl border p-4 ${ok ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}">
            <p class="text-sm font-semibold flex items-center gap-2 ${ok ? 'text-emerald-800' : 'text-rose-800'}"><i data-lucide="${ok ? 'circle-check' : 'circle-x'}" class="w-4 h-4 shrink-0"></i>${ok ? 'Bonne réponse' : 'Ce n\'est pas la bonne réponse'}</p>
            ${ok ? '' : `<p class="text-sm text-slate-700 mt-1.5">Réponse attendue : <strong class="font-semibold text-brand-dark">${texte(q.r[q.ok])}</strong></p>`}
            ${q.e ? `<p class="text-sm text-slate-600 mt-2 leading-relaxed">${texte(q.e)}</p>` : ''}
            ${lien ? `<a href="${esc(lien)}" target="_blank" rel="noopener" class="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-brand-dark"><i data-lucide="flag" class="w-3 h-3"></i>Signaler une erreur dans cette question</a>` : ''}
        </div>`;
    }

    /* ----- Carte mémo ----- */
    function vCartes(P) {
        const q = P.serie[P.i].q;
        const n = P.serie.length;
        const sues = P.rep.filter((r) => r && r.su).length;
        const revoir = P.rep.filter((r) => r && !r.su).length;
        return `
        <div class="${CARTE}">
            <div class="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 border-b border-slate-100">
                <p class="text-xs font-semibold text-slate-500">${P.revision ? 'Révision · ' : ''}Carte <span class="text-brand-dark">${P.i + 1}</span> sur ${n}</p>
                <div class="flex items-center gap-2">
                    <span class="text-xs text-slate-500"><span class="font-semibold text-emerald-700">${sues}</span> sues · <span class="font-semibold text-rose-700">${revoir}</span> à revoir</span>
                    <button type="button" data-q-action="quitter" class="${BTN.discret}" aria-label="Quitter les cartes mémo"><i data-lucide="x" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Quitter</span></button>
                </div>
            </div>
            ${vBarre(P, P.i)}
            <div class="p-5 sm:p-8 min-h-[13rem]">
                ${etiquette(P, q)}
                <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Question</p>
                <h3 class="font-display text-lg sm:text-xl font-bold text-brand-dark leading-snug outline-none" tabindex="-1" data-q-titre>${texte(q.q)}</h3>
                ${vCode(q)}
                <div aria-live="polite">${P.retournee ? `
                    <div class="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4">
                        <p class="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 mb-1">Réponse</p>
                        <p class="text-[15px] font-semibold text-brand-dark leading-snug">${texte(q.r[q.ok])}</p>
                        ${q.e ? `<p class="text-sm text-slate-600 mt-2 leading-relaxed">${texte(q.e)}</p>` : ''}
                    </div>` : ''}</div>
            </div>
            <div class="${PIED} flex items-center justify-between gap-3 min-h-[3.75rem]" data-q-pied>
                <p class="text-[11px] text-slate-400 hidden sm:block">${P.retournee ? '← à revoir · → je savais' : 'Espace : retourner la carte'}</p>
                ${P.retournee ? `<div class="flex gap-2 w-full sm:w-auto sm:ml-auto">
                    <button type="button" data-q-action="arevoir" class="${BTN.secondaire} flex-1 sm:flex-none"><i data-lucide="rotate-ccw" class="w-4 h-4"></i>À revoir</button>
                    <button type="button" data-q-action="su" class="${BTN.principal} flex-1 sm:flex-none"><i data-lucide="check" class="w-4 h-4"></i>Je savais</button>
                </div>` : `<button type="button" data-q-action="retourner" class="${BTN.principal} w-full sm:w-auto sm:ml-auto"><i data-lucide="eye" class="w-4 h-4"></i>Voir la réponse</button>`}
            </div>
        </div>`;
    }

    /* ----- Bilans ----- */
    function vActionsFin(P, nb, libelle) {
        return `
            <div class="px-5 sm:px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex flex-col-reverse sm:flex-row sm:items-center gap-2">
                <button type="button" data-q-action="intro" class="${BTN.discret} sm:mr-auto">Changer de mode${P.opts.matieres && P.opts.matieres.length > 1 ? ' ou de matières' : ''}</button>
                ${nb ? `<button type="button" data-q-action="erreurs" class="${BTN.secondaire}"><i data-lucide="undo-2" class="w-4 h-4"></i>${libelle} (${nb})</button>` : ''}
                <button type="button" data-q-action="rejouer" class="${BTN.principal}"><i data-lucide="rotate-ccw" class="w-4 h-4"></i>Nouvelle partie</button>
            </div>`;
    }

    function vBilanMatieres(P, juste) {
        if (!P.opts.matieres || P.opts.matieres.length < 2 || !P.opts.lienMatiere) return '';
        const parM = {};
        P.rep.forEach((r) => {
            if (!r || !r.q._m) return;
            const v = (parM[r.q._m] = parM[r.q._m] || { ok: 0, n: 0 });
            v.n++;
            if (juste(r)) v.ok++;
        });
        const lignes = Object.entries(parM).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
        if (lignes.length < 2) return '';
        return `
            <div class="mt-6">
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Bilan par matière</p>
                <ul class="border border-slate-200/90 rounded-xl divide-y divide-slate-100">${lignes.map(([id, v]) => {
                    const p = Math.round((100 * v.ok) / v.n);
                    const teinte = p >= 80 ? 'text-emerald-700' : p >= 50 ? 'text-amber-700' : 'text-rose-700';
                    return `<li class="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
                        <span class="min-w-0 truncate text-slate-700">${esc(nomMatiere(P, id) || id)}</span>
                        <span class="flex items-center gap-3 shrink-0"><span class="text-xs font-semibold ${teinte}">${v.ok}/${v.n}</span>
                        <a href="${esc(P.opts.lienMatiere(id))}" class="text-xs font-medium text-slate-500 hover:text-brand-dark hover:underline underline-offset-2">Réviser</a></span>
                    </li>`;
                }).join('')}</ul>
            </div>`;
    }

    function vFinQcm(P) {
        const n = P.serie.length;
        const score = P.rep.filter((r) => r && r.juste).length;
        const pct = Math.round((100 * score) / n);
        const erreurs = P.rep.filter((r) => r && !r.juste);
        const [titre, conseil, teinte] = pct >= 80
            ? ['Excellent travail', 'Vous maîtrisez l\'essentiel. Passez aux épreuves des années précédentes pour vous mettre en condition d\'examen.', 'emerald']
            : pct >= 50
                ? ['Bonne base', 'Relisez les questions manquées ci-dessous, puis relancez une partie.', 'amber']
                : ['À retravailler', 'Reprenez le cours ou la fiche récap, puis retentez : l\'ordre des questions et des réponses change à chaque partie.', 'rose'];
        const best = meilleur(P.opts.cle);
        const record = P.revision ? '' : P.record === 'record' ? 'Nouveau record personnel !'
            : P.record === 'premier' ? 'Score enregistré dans ce navigateur.'
                : best ? `Votre meilleur score : ${best.pct} % (${best.score}/${best.total})` : '';
        const liste = erreurs.length ? `
            <div class="mt-6">
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">À revoir (${erreurs.length})</p>
                <ol class="space-y-3">${erreurs.map((r) => `<li class="border border-slate-200/90 rounded-xl p-4">
                    ${etiquette(P, r.q)}
                    <p class="text-sm font-semibold text-brand-dark leading-snug">${texte(r.q.q)}</p>
                    ${vCode(r.q)}
                    <p class="text-sm mt-2 text-rose-700 flex gap-1.5"><i data-lucide="x" class="w-4 h-4 shrink-0 mt-0.5"></i><span>Votre réponse : ${texte(r.q.r[r.choisi])}</span></p>
                    <p class="text-sm mt-1 text-emerald-700 flex gap-1.5"><i data-lucide="check" class="w-4 h-4 shrink-0 mt-0.5"></i><span>Bonne réponse : ${texte(r.q.r[r.q.ok])}</span></p>
                    ${r.q.e ? `<p class="text-xs text-slate-500 mt-2 leading-relaxed">${texte(r.q.e)}</p>` : ''}
                </li>`).join('')}</ol>
            </div>` : '';
        return `
        <div class="${CARTE}">
            <div class="p-5 sm:p-6">
                <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <p class="font-display text-5xl font-extrabold tracking-tight text-brand-dark leading-none shrink-0 outline-none" tabindex="-1" data-q-titre>${score}<span class="text-slate-300 text-3xl">/${n}</span></p>
                    <div class="min-w-0">
                        <p class="flex flex-wrap items-center gap-2"><span class="font-display text-lg font-bold text-brand-dark">${titre}</span><span class="text-xs font-semibold px-2 py-0.5 rounded-md bg-${teinte}-50 text-${teinte}-700">${pct} %</span></p>
                        <p class="text-sm text-slate-500 mt-1 leading-relaxed">${P.revision ? 'Révision des questions manquées. ' : ''}${conseil}</p>
                        ${record ? `<p class="text-xs text-slate-500 mt-2 inline-flex items-center gap-1.5"><i data-lucide="trophy" class="w-3.5 h-3.5 text-amber-500"></i>${esc(record)}</p>` : ''}
                    </div>
                </div>
                ${vBilanMatieres(P, (r) => r.juste)}${liste}
            </div>
            ${vActionsFin(P, erreurs.length, 'Revoir mes erreurs')}
        </div>`;
    }

    function vFinCartes(P) {
        const n = P.serie.length;
        const sues = P.rep.filter((r) => r && r.su).length;
        const revoir = P.rep.filter((r) => r && !r.su);
        return `
        <div class="${CARTE}">
            <div class="p-5 sm:p-6">
                <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <p class="font-display text-5xl font-extrabold tracking-tight text-brand-dark leading-none shrink-0 outline-none" tabindex="-1" data-q-titre>${sues}<span class="text-slate-300 text-3xl">/${n}</span></p>
                    <div class="min-w-0">
                        <p class="font-display text-lg font-bold text-brand-dark">${sues === n ? 'Toutes les cartes sont acquises' : pluriel(revoir.length, 'carte') + ' à revoir'}</p>
                        <p class="text-sm text-slate-500 mt-1 leading-relaxed">${sues === n ? 'Bravo ! Vérifiez maintenant vos acquis avec le quiz noté.' : 'Relisez-les ci-dessous, puis repassez uniquement ces cartes jusqu\'à toutes les connaître.'}</p>
                    </div>
                </div>
                ${vBilanMatieres(P, (r) => r.su)}
                ${revoir.length ? `
                <div class="mt-6">
                    <p class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">À revoir (${revoir.length})</p>
                    <ol class="space-y-3">${revoir.map((r) => `<li class="border border-slate-200/90 rounded-xl p-4">
                        ${etiquette(P, r.q)}
                        <p class="text-sm font-semibold text-brand-dark leading-snug">${texte(r.q.q)}</p>
                        ${vCode(r.q)}
                        <p class="text-sm mt-2 text-emerald-700 flex gap-1.5"><i data-lucide="check" class="w-4 h-4 shrink-0 mt-0.5"></i><span>${texte(r.q.r[r.q.ok])}</span></p>
                        ${r.q.e ? `<p class="text-xs text-slate-500 mt-2 leading-relaxed">${texte(r.q.e)}</p>` : ''}
                    </li>`).join('')}</ol>
                </div>` : ''}
            </div>
            ${vActionsFin(P, revoir.length, 'Repasser ces cartes')}
        </div>`;
    }

    window.Quiz = { monter, meilleur };
})();
