// Shared quiz engine. Each session page sets window.QUIZ before loading this file:
// QUIZ = { id, title, subtitle, questions: [[topic, question, [4 options], correctIndex, explanation], ...] }
(function () {
  const QUIZ = window.QUIZ;
  const Q = QUIZ.questions.map(q => q.slice());
  const L = "ABCD";
  const KEY = "ml-lab-" + QUIZ.id;

  // Shuffle the options of each question in the same way for everyone (fixed seed),
  // so the correct answer is not always in the same position.
  let seed = [...QUIZ.id].reduce((s, ch) => s * 31 + ch.charCodeAt(0), 7) % 2147483646 + 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  Q.forEach(q => {
    const idx = [0, 1, 2, 3].sort(() => rnd() - 0.5);
    q[2] = idx.map(k => q[2][k]);
    q[3] = idx.indexOf(q[3]);
  });

  const $ = id => document.getElementById(id);
  const app = $("app"), prog = $("prog"), qnum = $("qnum"), live = $("live");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let st = { stage: "start", name: "", roll: "", i: 0, ans: [], order: [] };
  try { const saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.stage) st = saved; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  const cur = () => Q[st.order[st.i]];
  const score = () => st.order.reduce((s, qi, i) => s + (st.ans[i] === Q[qi][3] ? 1 : 0), 0);
  const newOrder = () => Q.map((_, i) => i).sort(() => Math.random() - 0.5);

  function head() {
    prog.style.width = (st.ans.filter(a => a !== undefined && a !== null).length / Q.length * 100) + "%";
    qnum.textContent = st.stage === "start" ? Q.length + " questions" : st.stage === "end" ? "Finished" : `Question ${st.i + 1} of ${Q.length}`;
    live.textContent = "Score: " + score();
  }

  function render() {
    head();
    if (st.stage === "start") return renderStart();
    if (st.stage === "q") return renderQuestion();
    renderEnd();
  }

  function renderStart() {
    app.innerHTML = `<div class="card">
      <h2 style="font-size:24px">Before you start</h2>
      <p>One question at a time. After each answer you see if you are right and why. Your score and a full review come at the end.</p>
      <label for="nm">Your name</label><input id="nm" autocomplete="name" value="${esc(st.name)}" placeholder="e.g. Asha K">
      <label for="rl">Roll number (optional)</label><input id="rl" autocomplete="off" value="${esc(st.roll)}" placeholder="e.g. 24CS045">
      <div class="nav"><button class="go" id="start">Start quiz</button></div></div>`;
    $("nm").oninput = e => { st.name = e.target.value; save(); };
    $("rl").oninput = e => { st.roll = e.target.value; save(); };
    $("start").onclick = () => { st.stage = "q"; st.i = 0; st.ans = []; st.order = newOrder(); save(); render(); };
  }

  function renderQuestion() {
    const [topic, q, opts, c, why] = cur();
    const a = st.ans[st.i], done = a !== undefined && a !== null;
    app.innerHTML = `<div class="card"><span class="tag">${esc(topic)} · Question ${st.i + 1}</span><p class="q">${esc(q)}</p>
      <div class="opts">${opts.map((o, k) => `<button class="opt${done && k === c ? " ok" : ""}${done && k === a && a !== c ? " bad" : ""}" data-k="${k}" ${done ? "disabled" : ""}><b>${L[k]}</b><span>${esc(o)}</span></button>`).join("")}</div>
      ${done ? `<div class="why${a !== c ? " no" : ""}"><strong>${a === c ? "Correct." : "Not quite. The answer is " + L[c] + "."}</strong> ${esc(why)}</div>` : ""}
      <div class="nav"><button class="go" id="next" ${done ? "" : "disabled"}>${st.i === Q.length - 1 ? "See my score" : "Next question"}</button></div></div>`;
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => { st.ans[st.i] = +b.dataset.k; save(); render(); $("next").focus(); });
    $("next").onclick = () => { if (st.i < Q.length - 1) st.i++; else { st.stage = "end"; st.finished = new Date().toLocaleString(); } save(); render(); window.scrollTo(0, 0); };
  }

  function renderEnd() {
    const s = score(), pct = Math.round(s / Q.length * 100);
    const msg = pct >= 85 ? "Excellent work!" : pct >= 60 ? "Good job. Look again at the questions you missed." : "Keep practising: rerun the session notebook and try again.";
    const who = [st.name, st.roll].filter(Boolean).join(" · ");
    const line = `${QUIZ.title} | ${who || "Student"} | ${s}/${Q.length} (${pct}%) | ${st.finished || ""}`;
    app.innerHTML = `<div class="card"><span class="tag">${who ? esc(who) + " · " : ""}Your result</span>
      <div class="big">${s}/${Q.length}</div><p class="q" style="margin-top:10px">${pct}% · ${msg}</p>
      <p class="note">Show this screen to your teacher, or copy the result line below.</p>
      <input id="line" readonly value="${esc(line)}">
      <div class="row"><button class="go" id="copy">Copy result</button><button class="ghost" id="again">Try again</button></div></div>
      <h2 style="font-size:22px;margin-top:28px">Review your answers</h2>
      <div class="rev">${st.order.map((qi, i) => { const q = Q[qi], ok = st.ans[i] === q[3];
        return `<div class="${ok ? "" : "x"}"><b>${i + 1}. ${ok ? "✓" : "✗"} ${esc(q[1])}</b><span>Answer: ${L[q[3]]}. ${esc(q[2][q[3]])}${ok ? "" : " · You chose " + L[st.ans[i]]}</span><span>${esc(q[4])}</span></div>`; }).join("")}</div>`;
    $("copy").onclick = async () => {
      try { await navigator.clipboard.writeText(line); $("copy").textContent = "Copied"; }
      catch (e) { $("line").select(); $("copy").textContent = "Select and copy"; }
    };
    $("again").onclick = () => { st = { stage: "q", name: st.name, roll: st.roll, i: 0, ans: [], order: newOrder() }; save(); render(); window.scrollTo(0, 0); };
  }

  document.title = QUIZ.title;
  render();
})();
