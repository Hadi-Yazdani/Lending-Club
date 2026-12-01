// Course components — shared by every lesson. No dependencies.
//
// QUIZ
//   <div class="quiz">
//     <div class="q" data-correct="2">          <!-- 0-based index of right option -->
//       <p class="stem">Question?</p>
//       <ol class="opts"><li>Option</li>...</ol>
//       <div class="why">Explanation shown after answering.</div>
//     </div>
//     <p class="quiz-score"></p>
//   </div>
//
// RECALL (retrieval practice: write first, then compare)
//   <div class="recall">
//     <p class="prompt">Explain ...</p>
//     <div class="model">Model answer.</div>
//   </div>

(function () {
  function initQuiz(quiz) {
    const qs = [...quiz.querySelectorAll(".q")];
    const scoreEl = quiz.querySelector(".quiz-score");
    let answered = 0, right = 0;

    const updateScore = () => {
      if (!scoreEl) return;
      scoreEl.textContent = answered === qs.length
        ? `Score: ${right} / ${qs.length}. Got one wrong? Re-read its explanation, then come back tomorrow and retry.`
        : `${answered} / ${qs.length} answered`;
    };

    qs.forEach((q) => {
      const correct = Number(q.dataset.correct);
      const why = q.querySelector(".why");
      if (why) why.hidden = true;
      const items = [...q.querySelectorAll(".opts > li")];
      const buttons = items.map((li, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.innerHTML = li.innerHTML;
        li.replaceChildren(b);
        b.addEventListener("click", () => {
          buttons.forEach((x) => (x.disabled = true));
          const ok = i === correct;
          b.classList.add(ok ? "right" : "wrong");
          buttons[correct].classList.add("right");
          answered++; if (ok) right++;
          if (why) {
            const v = document.createElement("span");
            v.className = "verdict " + (ok ? "right" : "wrong");
            v.textContent = ok ? "Correct. " : "Not quite. ";
            why.prepend(v);
            why.hidden = false;
          }
          updateScore();
        });
        return b;
      });
    });
    updateScore();
  }

  function initRecall(box) {
    const model = box.querySelector(".model");
    if (!model) return;
    model.hidden = true;
    const ta = document.createElement("textarea");
    ta.placeholder = "Answer from memory first. Don't scroll up.";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.textContent = "Compare with model answer";
    btn.addEventListener("click", () => {
      model.hidden = !model.hidden;
      btn.textContent = model.hidden ? "Compare with model answer" : "Hide model answer";
    });
    model.before(ta, btn);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".quiz").forEach(initQuiz);
    document.querySelectorAll(".recall").forEach(initRecall);
  });
})();
